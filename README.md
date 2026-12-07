# Legends for Hire — RPG Multiplayer Online

Um jogo de RPG de tabuleiro multiplayer em estilo HeroQuest/D&D para até 6 jogadores.

## Requisitos

- Python 3.x (instalado)
- Dependências Python: `python -m pip install -r requirements.txt`
- Navegador moderno (Chrome, Firefox, Edge)

## Onde os dados ficam

Contas, jogos salvos e grupos vivem numa **loja de documentos em memória**,
carregada na subida e gravada nos pontos seguros do jogo (volta à cidade, fim de
fase) e ao encerrar. Localmente o armazenamento são arquivos JSON, em
`accounts/`, `savegames/` e `groups/`.

### Persistência na hospedagem online

No Render Free o sistema de arquivos do serviço é temporário. Para conservar
contas, conquistas, grupos e campanhas, configure `LFH_DB_URL` com a URL TLS do
Postgres Neon no ambiente do servidor. O serviço escolhe Postgres quando a
variável existe; se o banco não puder ser carregado, o servidor não inicia com
uma loja vazia. Sem a variável, o modo local continua usando os arquivos JSON.

O servidor usa uma instância única porque cada processo mantém seu próprio
cache. Não aumente o número de instâncias sem mudar essa camada.

Para gerar um backup comprimido no computador, com `LFH_DB_URL` configurada no
ambiente local, execute:

```powershell
python tools/persistencia_postgres.py backup
```

Os backups ficam em `.backups/persistencia/` (ignorado pelo Git) e incluem
hashes de senha e dados de campanha. Guarde-os em local privado. Para copiar
arquivos JSON locais para um banco vazio, primeiro rode uma prévia; a importação
só grava chaves ausentes e nunca substitui documentos que já estão no banco:

```powershell
python tools/persistencia_postgres.py importar-arquivos "C:\caminho\para\o\jogo"
python tools/persistencia_postgres.py importar-arquivos "C:\caminho\para\o\jogo" --aplicar
```

> ⚠️ **Uma instância só.** Duas instâncias do servidor sobre o mesmo
> armazenamento teriam caches separados, e a última a gravar venceria — apagando
> o trabalho da outra **em silêncio**. Isto não é um detalhe de infraestrutura a
> ajustar no painel do provedor: é uma restrição do desenho. Se um dia o jogo
> precisar escalar horizontalmente, a loja tem de mudar antes.

Perder o processo de repente custa, no máximo, o que foi feito desde o último
ponto seguro — e o jogo nunca grava no meio de uma masmorra, então isso significa
refazer uma compra ou reentrar numa fase, nunca perder uma campanha.

## Como Rodar o Jogo

> O `server.py` serve a página **e** o WebSocket na **mesma porta (8765)** —
> não é mais preciso um servidor HTTP separado.

### Opção 1: Script Automático (Windows)

Duplo-clique em `iniciar.bat` — encerra servidores antigos, inicia o servidor e
abre o jogo no navegador.

### Opção 2: Script Python

python start.py

### Opção 3: Manual

python server.py

Navegador:
http://localhost:8765/index.html

## Jogar pela Internet (link único)

Duplo-clique em `iniciar-online.bat` (ou `python online.py`). Ele sobe o servidor
e abre um túnel HTTPS, imprimindo **um link** para você mandar aos amigos — eles
só abrem, escolhem o nome e entram pelo código da sala (não digitam endereço).

Requer um túnel instalado:
- **cloudflared** (recomendado, sem conta): `winget install cloudflare.cloudflared`
- **ngrok** (alternativa): https://ngrok.com/download

O jogo fica no ar enquanto a janela estiver aberta.

## Estrutura do Projeto

legends-for-hire/
├── index.html              # Cliente principal
├── server.py               # Servidor WebSocket
├── src/
│   ├── visualConfig.js     # Configuracao visual
│   ├── gameState.js        # Estado do jogo
│   ├── main.js             # Orquestrador
│   └── ui/theme.js         # Injetor CSS
└── assets/portraits/       # Fotos de personagens

## Troubleshooting

Se "Porta 8765 ja esta em uso":
1. Feche python.exe
2. Ou altere server.py porta

Se "Conexao recusada":
1. Verifique que server.py esta rodando
2. Verifique firewall (porta 8765)

Se "Letras erradas":
1. Recarregue pagina (Ctrl+Shift+R)
2. Limpe cache do navegador

## Como Jogar

1. Digite seu nome
2. Escolha classe (Guerreiro, Mago, etc)
3. Aguarde outros jogadores
4. Comece jogo
5. Explore masmorra, colete tesouro, mate inimigos

## Versao

Legends for Hire v1.0 — 2026-05-30
