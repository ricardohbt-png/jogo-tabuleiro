from pathlib import Path
from copy import deepcopy
import asyncio, json, sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S


def main():
    item = next(i for i in S.SHOP_MERCHANT if i.get('id') == 'elixir_da_furia')
    assert item['name'] == 'Elixir da Fúria'
    assert item['price'] == 90
    assert item['effect'] == 'fury_damage_bonus' and item['value'] == 3
    assert item['icon'] == 'assets/itens/elixir_da_furia.png' and Path(item['icon']).is_file()
    assert item['effect'] in S.GameRoom.BONUS_ACTION_EFFECTS
    shops = json.loads(Path('city_shops.json').read_text(encoding='utf-8'))
    mercadores = [name for name, stock in shops.items() if 'mercador' in stock]
    assert len(mercadores) == 8, mercadores
    assert all('elixir_da_furia' in shops[name]['mercador'] for name in mercadores)
    assert Path('src/lang/catalogo.js').read_text(encoding='utf-8').count('cat.item.elixir_da_furia.') == 2
    assert 'narracao.usa_elixir_da_furia' in Path('src/lang/narracao.js').read_text(encoding='utf-8')
    assert 'elixir_da_furia' in Path('tools/editor_catalog.js').read_text(encoding='utf-8')

    room = S.GameRoom('FURIA')
    async def noop(*args, **kwargs): return None
    room.gm_say = room.push_state = room.broadcast = noop
    room._is_turn = lambda pid: True
    errors = []
    async def send(pid, msg, *args, **kwargs): errors.append(msg)
    room.send_to = send
    player = S.make_player('p1', 'Teste', 'warrior', 0)
    room.players[player['id']] = player
    player['bag'] = [deepcopy(item)]
    room.round_num = 4
    asyncio.run(room.handle_use_item(player['id'], item['id']))
    assert player['bag'] == []
    assert player['elixir_furia_damage_bonus'] == 3
    assert player['elixir_furia_expires_round'] == 5
    assert room._bonus_elixir_furia(player) == 3
    assert room._bonus_fixo_dano_arma(player, {'id':'espada','die':'1d6'}, 0, 0, 0, 0) >= 3
    assert not [e for e in errors if isinstance(e, dict) and e.get('type') == 'error']

    room.round_num = 5
    assert room._bonus_elixir_furia(player) == 3
    room.round_num = 6
    assert room._bonus_elixir_furia(player) == 0
    asyncio.run(room._virada_de_rodada())
    assert 'elixir_furia_damage_bonus' not in player
    assert 'elixir_furia_expires_round' not in player
    print('Elixir da Fúria: uso, ação bônus, oito Mercadores, +3 dano até fim da próxima rodada e expiração verificados.')

if __name__ == '__main__':
    main()
