"""Bolsa cheia, mas o bolso do cinto já guarda unidades iguais: o item cabe e vai para o bolso.
Roda da raiz: python -X utf8 tools/test_bolso_com_bolsa_cheia.py"""
import asyncio
import subprocess
import unittest
from copy import deepcopy
from pathlib import Path

from test_projeteis import S, sala

ROOT = Path(__file__).resolve().parents[1]


def item(iid):
    return deepcopy(S._DUNGEON_ITEM_CATALOG[iid])


class BolsoComBolsaCheiaTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.r, self.p = sala()
        self.erros = []
        async def cap(pid, msg, *a, **k):
            if isinstance(msg, dict) and msg.get('type') == 'error':
                self.erros.append(msg.get('msg'))
        self.r.send_to = cap
        self.p['bag_size'] = 3
        self.p['bag'] = [item('longsword'), item('chainmail'), item('helm_iron')]
        belt = item('cinto_utilidades')
        self.r._normalize_utility_belt(belt)
        belt['utility_belt_token'] = 't'
        belt['utility_belt_slots'][0] = {'item': item('health_potion_small'), 'quantity': 1}
        self.p['gear']['item1'] = belt
        self.belt = belt

    def qtd(self):
        return self.belt['utility_belt_slots'][0]['quantity']

    async def test_bau_com_bolsa_cheia_manda_para_o_bolso(self):
        self.r.chests['c1'] = {'id': 'c1', 'pos': [1, 2], 'gold': 0, 'items': [item('health_potion_small')]}
        await self.r.handle_take_from_chest('p1', 'c1', 'item', 0)
        self.assertEqual(self.qtd(), 2, self.erros)
        self.assertEqual(len(self.p['bag']), 3)
        self.assertNotIn('c1', self.r.chests)

    async def test_chao_com_bolsa_cheia_manda_para_o_bolso(self):
        self.r.ground_items['g1'] = {'id': 'g1', 'item': item('health_potion_small'), 'pos': [1, 2]}
        await self.r.handle_pickup_item('p1', 'g1')
        self.assertEqual(self.qtd(), 2, self.erros)
        self.assertNotIn('g1', self.r.ground_items)

    async def test_bolso_lotado_ou_item_diferente_continua_recusado(self):
        self.belt['utility_belt_slots'][0]['quantity'] = 4          # cinto de utilidades: 4 por bolso
        self.r.ground_items['g1'] = {'id': 'g1', 'item': item('health_potion_small'), 'pos': [1, 2]}
        await self.r.handle_pickup_item('p1', 'g1')
        self.assertIn('g1', self.r.ground_items)
        self.assertEqual(self.qtd(), 4)
        self.assertTrue(self.erros)

    async def test_bolso_vazio_recebe_item_com_bolsa_cheia(self):
        self.r.ground_items['g1'] = {'id': 'g1', 'item': item('antidote'), 'pos': [1, 2]}
        await self.r.handle_pickup_item('p1', 'g1')
        self.assertEqual(self.belt['utility_belt_slots'][1]['item']['id'], 'antidote', self.erros)
        self.assertEqual(len(self.p['bag']), 3)

    def test_servidor_publica_ids_elegiveis(self):
        ids = S._cinto_elegiveis_ids()
        for iid in ('health_potion_small', 'antidote', 'pao', 'vela_escuridao'):
            self.assertIn(iid, ids)
        for iid in ('longsword', 'chainmail', 'laminas_riposta'):
            self.assertNotIn(iid, ids)
        self.assertIn('cinto_elegiveis', S.ESTADO_DIFERIVEL)

    def test_cliente_cabe_no_bolso(self):
        js = (ROOT / 'tools' / '_tmp_cabe_bolso.js')
        js.write_text('''
const fs = require('fs');
global.window = global; global.document = undefined; global.localStorage = {getItem(){return null;},setItem(){}};
const src = fs.readFileSync(%r, 'utf8');
const m = src.match(/function _capacidadePilhaBolso[\\s\\S]*?function groundItemPickable/)[0].replace('function groundItemPickable','');
const f = new Function('cintoElegiveis', m + '; return {cabeNoBolso};')(new Set(['pocao', 'outra']));
const bolso = (id, q, belt='cinto_utilidades') => ({gear:{item1:{id:belt, utility_belt_slots:[{item:{id}, quantity:q}, null]}}});
const ok = (c, msg) => { if(!c){ console.error('FALHOU', msg); process.exit(1);} };
ok(f.cabeNoBolso(bolso('pocao', 1), {id:'pocao'}), 'cabe com espaço');
ok(!f.cabeNoBolso(bolso('pocao', 4), {id:'pocao'}), 'bolso lotado (4)');
ok(f.cabeNoBolso(bolso('pocao', 7, 'maravilha_aventureiro_maior'), {id:'pocao'}), 'maravilha comporta 8');
ok(!f.cabeNoBolso(bolso('pocao', 8, 'maravilha_aventureiro_maior'), {id:'pocao'}), 'maravilha lotada');
ok(!f.cabeNoBolso(bolso('pocao', 1), {id:'espada'}), 'item diferente e inelegível');
ok(!f.cabeNoBolso({gear:{}}, {id:'pocao'}), 'sem cinto');
ok(f.cabeNoBolso(bolso('pocao', 4), {id:'outra'}), 'item diferente elegível com bolso vazio');
ok(!f.cabeNoBolso(bolso('pocao', 4), {id:'espada'}), 'item inelegível não cabe em bolso vazio');
const cheio = {gear:{item1:{id:'cinto_utilidades', utility_belt_slots:[{item:{id:'a'},quantity:1},{item:{id:'b'},quantity:1}]}}};
ok(!f.cabeNoBolso(cheio, {id:'outra'}), 'sem bolso vazio');
ok(!f.cabeNoBolso(bolso('pocao', 4), {id:'pocao'}), 'bolso do mesmo item lotado não abre outro no mesmo cinto');
console.log('OK');
''' % str(ROOT / 'src' / 'gameState.js'), encoding='utf-8')
        try:
            r = subprocess.run(['node', str(js)], capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        finally:
            js.unlink(missing_ok=True)


if __name__ == '__main__':
    unittest.main()
