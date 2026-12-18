# Marcas de pista (etapa 1)

## Intenção
O jogador não sabe onde começar uma missão: o destino fica escondido até alguém ouvir a
conversa certa (ex.: "Emboscada no Vau" depende do taverneiro de Alva e Luz). A marca mostra
**onde** clicar, sem contar o conteúdo.

Etapas seguintes (fora desta): caderno de pistas e rumores, usando a mesma detecção.

## Abordagens consideradas
1. **Automática** — sem cadastro; pode marcar algo que o autor queria esconder.
2. **Manual** — controle total; exige marcar as conversas existentes e lembrar nas próximas.
3. **Automática com ajuste por conversa** — *escolhida*: o automático cobre o que já existe e
   o ajuste cobre os segredos.

## Regra
Cada conversa ganha o campo opcional `pista`: `automatico` (ausente), `sempre`, `nunca`.

Uma conversa está marcada quando está **disponível agora** (requisito atendido e, se for de uso
único, ainda não feita) e:
- `sempre`; ou
- `automatico` e concede (`efeito.fato`/`fatos`) um fato que o grupo ainda não tem e que é
  exigido (`fato`/`tambem_fato`) por outra conversa, em qualquer cidade, ou por um destino.

`nunca` não marca. Fato usado só por slides ou falas de masmorra não conta. Conversa que só dá
item ou renome não é marcada no automático.

## O que o jogador vê
- **Cidade:** ❗ no ponto cuja cena tem conversa marcada (taverna, templo, mercado...).
- **Cena:** ❗ no personagem e no botão da conversa.
- **Mapa-múndi:** ❗ na cidade que tem ao menos uma cena **ligada a um ponto** com conversa
  marcada.
- A marca some quando a conversa é feita e aparece no próximo passo da corrente.
- Tem texto acessível ("Há uma pista aqui"), PT e EN.

## Onde mexe
- `server.py`: preservar `pista` na validação das conversas; calcular a marca no servidor e
  mandar só booleanos no `city_state` (conversa, personagem, ponto, cidade do mapa-múndi).
  Nada do texto de outra cidade viaja.
- `game.js` / `game.css`: desenhar as marcas.
- `tools/editor_city.js`: seletor "Marca de pista" na conversa.
- `src/lang/interface.js`: textos.
- Teste novo: regra (automático, sempre, nunca, fato já obtido, requisito não atendido,
  cidade no mapa) e desenho no cliente.

## Fora de escopo
Caderno de pistas, rumores, marca em entradas de masmorra e nos destinos do mapa-múndi.
