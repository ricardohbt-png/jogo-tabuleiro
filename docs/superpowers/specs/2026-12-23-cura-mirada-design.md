# Cura do Clérigo mirada no tabuleiro (cópia de teste)

**Por quê:** a lista de nomes esconde onde cada aliado está; o jogador quer escolher no mapa.

**Como:** Cura abre uma mira com os dados (até o teto) e o Manto na barra. O tabuleiro pinta
verde (até 1 casa e o próprio), amarelo (2-4, 🍖1) e laranja (5-7, 🍖2), respeitando parede e
altura. Faixa que não dá para pagar fica cinza. O custo sai pela distância. Aliado ferido ganha
anel. Mouse/foco mostra o total; no toque, o 1º toque mostra e o 2º confirma. Esc cancela.

**Não muda:** regras, preços, servidor, mensagem `cura`.

**Abordagens:** (A) reusar a sessão de mira e os planos do 3D/2D — escolhida;
(B) manter o painel e só trocar o modal de nomes — mantém um passo a mais.
