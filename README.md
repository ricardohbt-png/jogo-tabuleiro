# Legends for Hire — RPG Multiplayer Online

Um jogo de RPG de tabuleiro multiplayer em estilo HeroQuest/D&D para até 6 jogadores.

## Requisitos

- Python 3.x (instalado)
- Dependências Python: `python -m pip install -r requirements.txt`
- Navegador moderno (Chrome, Firefox, Edge)

## Onde os dados ficam

No modo online, o navegador guarda uma cópia local criptografada em IndexedDB.
O servidor coordena as partidas e mantém apenas cache/arquivos transitórios; não
usa Neon, Postgres nem outro banco de dados. As alterações são espelhadas para
os navegadores autenticados dos participantes. A hospedagem Render gratuita não
tem persistência de disco, então um reinício pode encerrar a sala ao vivo; cada
jogador recupera seus jogos ao entrar novamente pelo mesmo navegador.

Para trazer uma conta já existente, preencha apelido e senha na tela inicial e
use **Importar backup local neste navegador** para escolher o arquivo `.json.gz`
que já foi baixado. O pacote fica criptografado com a senha da conta no próprio
navegador, nunca é enviado integralmente ao servidor e não sincroniza entre
dispositivos. Mantenha também o arquivo original em local privado como cópia de
segurança. Limpar os dados do navegador apaga a cópia local.

O serviço online deve permanecer com uma instância: cada processo mantém seu
próprio cache e as salas multiplayer vivem na memória do processo.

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
