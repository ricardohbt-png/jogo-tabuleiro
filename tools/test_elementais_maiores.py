"""Regressões dos Elementais Maiores ND 6."""
import os
import sys
import unittest
import asyncio
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


class FichasElementaisMaiores(unittest.TestCase):
    def setUp(self):
        self.fichas = {m.get("type"): m for m in S.MONSTER_DEFS}

    def ficha(self, tipo):
        self.assertIn(tipo, self.fichas, f"ficha ausente: {tipo}")
        return self.fichas[tipo]

    def test_fogo_maior_usa_bola_de_fogo_contra_um_unico_adversario(self):
        room = S.GameRoom("TESTE_FOGO_MAIOR")
        room.phase = "playing"
        room.map_w = room.map_h = 24
        room.tiles = [[S.FLOOR] * 24 for _ in range(24)]
        room.rooms = [{"id": 1, "x": 0, "y": 0, "w": 24, "h": 24,
                       "cx": 12, "cy": 12, "locked": False, "doors": []}]
        room.players = {}
        room.monsters = {}
        room.materiais = {}
        async def noop(*_args, **_kwargs):
            pass
        room.broadcast = room.send_to = room.gm_say = room.push_state = noop
        defs = {m["type"]: m for m in S.MONSTER_DEFS}
        fire = S.make_monster(defs["elemental_fogo_maior"], room.rooms[0])
        target = S.make_monster(defs["elemental_gelo_maior"], room.rooms[0])
        fire.update(pos=[8, 12], room_id=1)
        target.update(pos=[12, 12], room_id=1)
        room.monsters = {fire["id"]: fire, target["id"]: target}
        room.round_num = 1
        hp_before = target["hp"]
        used = asyncio.run(room._monster_try_spell(fire, [{"kind": "monster", "obj": target}]))
        self.assertTrue(used)
        self.assertLess(target["hp"], hp_before)
        self.assertEqual(fire["spell_cooldowns"]["bola_fogo"], 11)

    def test_as_seis_variantes_sao_nd6(self):
        for elemento in ("fogo", "gelo", "pedra", "eletrico", "ar", "agua"):
            with self.subTest(elemento=elemento):
                ficha = self.ficha(f"elemental_{elemento}_maior")
                self.assertEqual((ficha["tier"], ficha["cr"]), (6, 6))

    def test_miniaturas_sao_20_porcento_maiores_sem_alterar_pegada(self):
        for elemento in ("fogo", "gelo", "pedra", "eletrico", "ar", "agua"):
            with self.subTest(elemento=elemento):
                base = self.ficha(f"elemental_{elemento}")
                maior = self.ficha(f"elemental_{elemento}_maior")
                self.assertEqual(maior.get("vscale"), [1.2, 1.2])
                self.assertEqual(base.get("vscale", [1, 1]), [1, 1])
                self.assertEqual(maior["size"], base["size"])
                spawn = S.make_monster(maior, {"id": "sala-teste", "cx": 2, "cy": 2})
                self.assertEqual(spawn["vscale"], [1.2, 1.2])

    def test_versoes_maiores_preservam_passivas_elementais_existentes(self):
        esperadas = {
            "fogo": {"corpo_energetico", "dano_retaliacao", "intensidade"},
            "gelo": {"nucleo_frio", "congelamento_progressivo"},
            "pedra": {"inabalavel", "impacto_devastador"},
            "eletrico": {"corpo_energetico", "sobrecarga", "salto_eletrico"},
            "ar": {"corpo_intangivel", "velocidade_vento", "voo", "turbilhao"},
            "agua": {"onda_envolvente", "mare_viva", "solidificar_frio", "vortice_das_mares"},
        }
        for elemento, ids in esperadas.items():
            with self.subTest(elemento=elemento):
                ficha = self.ficha(f"elemental_{elemento}_maior")
                presentes = {a.get("id") for a in ficha["special_abilities"]}
                self.assertTrue(ids <= presentes, f"passivas removidas: {ids - presentes}")

    def test_fogo_maior_tem_bola_e_sopro_com_recargas_diferentes(self):
        ficha = self.ficha("elemental_fogo_maior")
        self.assertEqual((ficha["hp"], ficha["ac"]), (64, 18))
        self.assertEqual((ficha["attacks"][0]["atk_bonus"], ficha["attacks"][0]["damage"]),
                         (9, "2d8+6"))
        self.assertEqual(ficha["caster_level"], 4)
        self.assertEqual(ficha["monster_spells"], [
            {"id": "bola_fogo", "limit_mode": "cooldown", "cooldown_turns": 10}
        ])
        sopro = next(a for a in ficha["special_abilities"] if a.get("id") == "sopro_dragao")
        self.assertEqual((sopro["damage"], sopro["dc"], sopro["cooldown_turns"]), ("3d6", 15, 8))
        self.assertIsNone(sopro.get("uses_per_combat"))

    def test_gelo_maior_usa_chamado_do_inverno_com_recarga_de_segundo_circulo(self):
        ficha = self.ficha("elemental_gelo_maior")
        self.assertEqual(ficha["monster_spells"], [
            {"id": "raio_congelante", "limit_mode": "cooldown", "cooldown_turns": 10},
            {"id": "chamado_inverno", "limit_mode": "cooldown", "cooldown_turns": 15},
        ])
        self.assertEqual(ficha["monster_spell_dc"], 15)
        raio = next(a for a in ficha["special_abilities"] if a.get("id") == "raio_congelante")
        self.assertIn("nível 5", raio["descricao"])

    def test_pedra_maior_tem_brutalidade_e_golpe_devastador_acumulaveis(self):
        ficha = self.ficha("elemental_pedra_maior")
        brut = next(a for a in ficha["special_abilities"] if a.get("id") == "brutalidade")
        golpe = next(a for a in ficha["special_abilities"] if a.get("source_id") == "golpe_devastador")
        self.assertEqual(brut["cooldown_turns"], 3)
        self.assertEqual(golpe["cooldown_turns"], 2)
        self.assertEqual(golpe["uses_per_day"], 3)
        self.assertEqual(brut["monster_effect"], "brutalidade_todos_ataques")
        self.assertEqual((golpe["source"], golpe["source_id"]), ("heroi", "golpe_devastador"))

    def test_eletrico_maior_usa_relampago_de_nivel5_e_8_casas(self):
        ficha = self.ficha("elemental_eletrico_maior")
        self.assertEqual(ficha["caster_level"], 5)
        self.assertEqual(ficha["monster_spells"], [
            {"id": "relampago", "limit_mode": "cooldown", "cooldown_turns": 10}
        ])
        self.assertEqual(ficha["monster_spell_dc"], 15)
        raio = next(a for a in ficha["special_abilities"] if a.get("id") == "relampago")
        self.assertIn("8 casas", raio["descricao"])

    def test_ar_maior_preserva_movimento9_e_jato_de_ar_tem_recarga15(self):
        ficha = self.ficha("elemental_ar_maior")
        self.assertEqual((ficha["movement"], ficha["movement_exception"]), (9, True))
        self.assertEqual(ficha["monster_spells"], [
            {"id": "jato_ar", "limit_mode": "cooldown", "cooldown_turns": 15}
        ])
        self.assertEqual(ficha["monster_spell_dc"], 15)

    def test_agua_maior_mantem_vortice_e_adiciona_senhor_das_aguas(self):
        ficha = self.ficha("elemental_agua_maior")
        self.assertEqual(ficha["monster_spells"], [
            {"id": "senhor_das_aguas", "limit_mode": "cooldown", "cooldown_turns": 20}
        ])
        self.assertEqual(ficha["monster_spell_dc"], 15)
        self.assertTrue(any(a.get("id") == "vortice_das_mares" for a in ficha["special_abilities"]))

    def test_cd_fixa_15_e_recargas_chegam_a_ficha_criada(self):
        classe = type("ContextoTeste", (), {"players": {}, "_eh_jogador": lambda self, alvo: False})
        room = classe()
        magia = {"circulo": "terceiro"}
        self.assertEqual(S.GameRoom._dif_magia(room, {"monster_spell_dc": 15, "int_": 10}, magia), 15)
        maior = self.ficha("elemental_agua_maior")
        criado = S.make_monster(maior, {"id": "sala-teste", "cx": 2, "cy": 2})
        self.assertEqual(criado["monster_spell_dc"], 15)
        self.assertEqual(criado["spell_cooldowns"], {})
        self.assertEqual(criado["monster_spells"][0]["cooldown_turns"], 20)


if __name__ == "__main__":
    unittest.main()
