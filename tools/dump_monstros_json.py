"""Exporta o bestiário (nativos e personalizados já mesclados) como JSON para testes de cliente.

Cada item: {type, attacks, special_abilities, equipment_consumables}.
Roda da raiz: python -X utf8 tools/dump_monstros_json.py
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import server as S  # noqa: E402


def main():
    saida = []
    for d in S.MONSTER_DEFS:
        saida.append({
            "type": d.get("type"),
            "attacks": d.get("attacks") or [],
            "special_abilities": d.get("special_abilities") or [],
            "equipment_consumables": d.get("equipment_consumables") or [],
        })
    print(json.dumps(saida, ensure_ascii=False, default=str))


if __name__ == "__main__":
    main()
