"""Contrato do Cetro da Bênção, lojas dos Templos e aba Cetros."""
import json
import sys
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
import server as S

class CetroDaBencaoTests(unittest.TestCase):
    def test_arma_magia_e_restricao(self):
        item=next(i for i in S.SHOP_TEMPLE if i['id']=='cetro_da_bencao')
        weapon=S.WEAPONS['cetro_da_bencao']
        self.assertEqual(item['price'],2500)
        self.assertEqual(item['allowed_classes'],['cleric'])
        self.assertEqual(item['item_slot'],'weapon')
        self.assertEqual(item['die'],'1d4')
        self.assertEqual(item['damage_bonus'],1)
        self.assertEqual(item['crit_min_nat_roll'],20)
        self.assertTrue(item['crit_nat20_stuns'])
        self.assertTrue(weapon['crit_nat20_stuns'])
        self.assertEqual(item['cetro_spell'],'abencoar')
        self.assertEqual(item['cetro_cooldown'],10)

    def test_todos_os_templos_e_aba(self):
        temples=[shops['templo'] for shops in S.CITY_SHOPS.values() if isinstance(shops.get('templo'),list)]
        self.assertGreater(len(temples),1)
        self.assertTrue(all('cetro_da_bencao' in ids for ids in temples))
        game=(ROOT/'game.js').read_text(encoding='utf-8')
        self.assertIn("['pocoes','equipamentos','outros_itens','servicos','cetros']",game)
        self.assertIn("categoria==='cetros'",game)

    def test_imagem_transparente(self):
        from PIL import Image
        im=Image.open(ROOT/'assets/itens/cetro_da_bencao.png')
        self.assertEqual(im.format,'PNG')
        self.assertEqual(im.mode,'RGBA')
        self.assertLess(im.getchannel('A').getextrema()[0],255)

    def test_acesso_a_bencao_validado_no_servidor(self):
        source=(ROOT/'server.py').read_text(encoding='utf-8')
        self.assertIn('cetro_ready_key = "cetro_bencao_ready_round"',source)
        self.assertIn('data.get("_cetro_bencao_fortalecido")',source)
        self.assertIn('cetro_item[cetro_ready_key] = round_atual + int(',source)

if __name__=='__main__': unittest.main()
