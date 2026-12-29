"""Valida o PNG e o vínculo visual do Olho de Arveluz."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S

def main():
    item = next(i for i in S._read_custom_items() if i["id"] == "olho_de_arveluz")
    ok, validated = S._validate_custom_item(item)
    assert ok
    assert validated["icon"] == "assets/itens/olho_de_arveluz.png"
    inv = S._custom_accessory_inventory_dict(validated)
    assert inv["icon"] == "assets/itens/olho_de_arveluz.png"
    assert "olho_de_arveluz" not in {i["id"] for i in S.SHOP_MERCHANT}
    assert Path("assets/itens/olho_de_arveluz.png").is_file()
    print("Olho de Arveluz: PNG vinculado ao item; fora do estoque de loja como antes")

if __name__ == "__main__":
    main()
