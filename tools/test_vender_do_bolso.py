"""Itens guardados nos bolsos do cinto aparecem na venda e saem uma unidade por vez.
Roda da raiz: python -X utf8 tools/test_vender_do_bolso.py"""
import subprocess
import unittest
from copy import deepcopy
from pathlib import Path

from test_projeteis import S, sala

ROOT = Path(__file__).resolve().parents[1]


def item(iid):
    return deepcopy(S._DUNGEON_ITEM_CATALOG[iid])


class VenderDoBolsoTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.r, self.p = sala()
        self.r.phase = 'city'
        self.erros = []
        async def cap(pid, msg, *a, **k):
            if isinstance(msg, dict) and msg.get('type') == 'error':
                self.erros.append(msg.get('msg'))
        self.r.send_to = cap
        belt = item('cinto_utilidades')
        self.r._normalize_utility_belt(belt)
        pocao = item('health_potion_small')
        pocao['buy_price'] = 30
        belt['utility_belt_slots'][0] = {'item': pocao, 'quantity': 2}
        belt['utility_belt_slots'][2] = {'item': item('pao'), 'quantity': 1}
        self.p['gear']['item1'] = belt
        self.p['gold'] = 0
        self.belt = belt

    async def test_vende_uma_unidade_por_vez(self):
        await self.r.handle_shop_sell('p1', 'belt_item1_0')
        self.assertEqual(self.p['gold'], 10, self.erros)
        self.assertEqual(self.belt['utility_belt_slots'][0]['quantity'], 1)
        await self.r.handle_shop_sell('p1', 'belt_item1_0')
        self.assertEqual(self.p['gold'], 20)
        self.assertIsNone(self.belt['utility_belt_slots'][0])        # última unidade esvazia o bolso
        self.assertEqual(self.belt['utility_belt_slots'][2]['quantity'], 1)   # os outros bolsos ficam

    async def test_vende_todas_as_unidades_do_bolso(self):
        await self.r.handle_shop_sell('p1', 'belt_item1_0_todos')
        self.assertEqual(self.p['gold'], 20, self.erros)             # 2 × (30 // 3)
        self.assertIsNone(self.belt['utility_belt_slots'][0])
        self.assertEqual(self.belt['utility_belt_slots'][2]['quantity'], 1)

    async def test_vende_todas_respeita_unidades_com_valores_diferentes(self):
        entry = self.belt['utility_belt_slots'][0]
        entry['quantity'] = 3
        outra = deepcopy(entry['item']); outra['buy_price'] = 60
        entry['remaining_items'] = [outra, deepcopy(outra)]
        await self.r.handle_shop_sell('p1', 'belt_item1_0_todos')
        self.assertEqual(self.p['gold'], 10 + 20 + 20, self.erros)

    async def test_vende_pilha_inteira_da_aljava(self):
        aljava = item('aljava_pequena')
        flechas = item('flechas') if 'flechas' in S._DUNGEON_ITEM_CATALOG else {
            'id': 'flechas', 'name': 'Flechas', 'effect': 'ammo', 'ammo_type': 'flechas'}
        flechas.update({'effect': 'ammo', 'ammo_count': 20, 'buy_price': 30})   # pacote de 10 por 30 -> 20 por 60 -> 1/3 = 20
        aljava['quiver_slots'] = [flechas, None]
        self.p['gear']['off_hand'] = aljava
        await self.r.handle_shop_sell('p1', 'quiver_off_hand_0')
        self.assertEqual(self.p['gold'], 20, self.erros)
        self.assertEqual(aljava['quiver_slots'], [None, None])
        self.erros.clear()
        await self.r.handle_shop_sell('p1', 'quiver_off_hand_0_todos')       # aljava só vende a pilha inteira
        self.assertTrue(self.erros)

    async def test_slot_invalido_ou_vazio_e_recusado(self):
        for slot in ('belt_item1_1', 'belt_item1_9', 'belt_item2_0', 'belt_item3_0', 'belt_item1_x', 'belt_item1',
                     'belt_item1_1_todos', 'quiver_off_hand_0', 'quiver_x_0', 'quiver_item1_9'):
            with self.subTest(slot=slot):
                self.erros.clear()
                await self.r.handle_shop_sell('p1', slot)
                self.assertTrue(self.erros, slot)
                self.assertEqual(self.p['gold'], 0)

    async def test_item_favorito_nao_vende(self):
        self.belt['utility_belt_slots'][0]['item']['favorito'] = True
        await self.r.handle_shop_sell('p1', 'belt_item1_0')
        self.assertEqual(self.p['gold'], 0)
        self.assertEqual(self.belt['utility_belt_slots'][0]['quantity'], 2)
        self.assertTrue(self.erros)

    async def test_fora_da_cidade_nao_vende(self):
        self.r.phase = 'playing'
        await self.r.handle_shop_sell('p1', 'belt_item1_0')
        self.assertEqual(self.p['gold'], 0)
        self.assertEqual(self.belt['utility_belt_slots'][0]['quantity'], 2)

    def test_pacote_de_municao_do_cliente_bate_com_a_loja(self):
        cinco = {a['id'] for a in S.SHOP_AMMO if a.get('ammo_count') == 5}
        js = (ROOT / 'game.js').read_text(encoding='utf-8')
        import re
        lista = set(re.findall(r"'([a-z_]+)'", re.search(r"function _pacoteMunicaoLoja\(pilha\)\{\s*return \[(.*?)\]", js, re.S).group(1)))
        self.assertEqual(lista, cinco)

    def test_lista_de_venda_do_cliente_inclui_os_bolsos(self):
        js = ROOT / 'tools' / '_tmp_vender_bolso.js'
        js.write_text(r'''
const fs = require('fs');
const src = fs.readFileSync(%r, 'utf8').replace(/\r\n/g, '\n');
const i = src.indexOf('function _pacoteMunicaoLoja');
const corpo = src.slice(i, src.indexOf('function _renderRepairItems'));
const html = {v: ''};
const ctx = {
  GS: {cityState: {players: [{id: 'p1', gear: {item1: {id: 'cinto_utilidades', name: 'Cinto', utility_belt_slots: [
    {item: {id: 'health_potion_small', name: 'Poção', buy_price: 30}, quantity: 3}, null]},
    off_hand: {id: 'aljava_pequena', name: 'Aljava', quiver_slots: [{id: 'flechas', name: 'Flechas', effect: 'ammo', ammo_count: 20, buy_price: 30}, null]}}, bag: []}]}, myPid: 'p1'},
  _ouroDisponivelCidade: () => 0, $: () => ({textContent: ''}),
  document: {getElementById: () => ({set innerHTML(v) { html.v = v; }, querySelectorAll: () => []})},
  t: (k, p) => k + JSON.stringify(p || {}), _rotulo: (a, b, c) => c, itemIconHTML: () => '', _itemDesc: () => '',
  _esc: x => x, aplicarTooltipAoItemDados() {},
};
const f = new Function(...Object.keys(ctx), corpo + '; return _renderSellItems;')(...Object.values(ctx));
ctx.$ = id => ({textContent: '', set innerHTML(v) { html.v = v; }, querySelectorAll: () => []});
const g = new Function(...Object.keys(ctx), corpo + '; return _renderSellItems;')(...Object.values(ctx));
g('all');
const ok = (c, m) => { if (!c) { console.error('FALHOU', m, html.v.slice(0, 300)); process.exit(1); } };
ok(html.v.includes("sellItem('belt_item1_0')"), 'botão vender do bolso');
ok(html.v.includes('×3'), 'quantidade do bolso');
ok(html.v.includes("sellItem('belt_item1_0_todos')"), 'botão vender todas');
ok(html.v.includes('ui.loja.vender_todas{"n":3,"preco":30}'), 'preço de todas: ' + html.v.slice(-300));
ok(!html.v.includes('belt_item1_1'), 'bolso vazio não aparece');
ok(html.v.includes("sellItem('quiver_off_hand_0')"), 'pilha da aljava');
ok(!html.v.includes('quiver_off_hand_0_todos'), 'aljava não tem vender todas');
ok(/\+💰 20/.test(html.v), 'preço da pilha da aljava (20 flechas, pacote de 10 a 30 -> 20)');
console.log('OK');
''' % str(ROOT / 'game.js'), encoding='utf-8')
        try:
            r = subprocess.run(['node', str(js)], capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        finally:
            js.unlink(missing_ok=True)


if __name__ == '__main__':
    unittest.main()
