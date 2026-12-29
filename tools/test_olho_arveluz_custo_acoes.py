"""Regressão do poder oculto do Olho de Arveluz."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S

def main():
    room = S.GameRoom("TEST")
    p = S.make_player("hero", "Herói", "warrior", 0)
    p["gear"]["ring1"] = {"id": "olho_de_arveluz"}
    p["fome"], p["sede"] = 0, 0
    assert room._olho_arveluz_equipado(p)
    assert room._custo_fome_sede_efetivo(p, 4, 5) == (0, 0)
    assert room._corpo_pesado(p, 4, 5) == (0, 0)
    assert room._acao_pode_pagar_fome_sede(p, 4, 5)
    room._consumir_recursos(p, "acao")
    assert (p["fome"], p["sede"]) == (0, 0)
    assert room._corpo_pesado(p, 4, 5, contexto="manutencao") == (0, 0)
    assert room._custo_fome_sede_efetivo(p, 4, 5, contexto="manutencao") == (0, 0)
    assert room._custo_manutencao_animados(p, 3) == 3  # o débito é anulado pelo item
    p["class_id"] = "mage"
    p["encore_magia_gratis"] = 1
    assert room._custo_fome_sede_efetivo(p, 4, 5, contexto="magia") == (0, 0)
    assert p["encore_magia_gratis"] == 0

    p["gear"]["ring1"] = None
    assert not room._olho_arveluz_equipado(p)
    assert room._custo_fome_sede_efetivo(p, 4, 5) == (4, 5)
    assert not room._acao_pode_pagar_fome_sede(p, 4, 5)
    print("Olho de Arveluz: isenta todos os custos de fome/sede enquanto equipado")

if __name__ == "__main__":
    main()
