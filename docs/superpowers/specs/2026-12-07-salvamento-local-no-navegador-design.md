# Salvamento local no navegador

## Intenção

Manter contas, conquistas e campanhas de cada jogador no próprio navegador. O servidor Render continua coordenando as partidas ao vivo, mas não usa Postgres/Neon nem promete persistência no disco temporário do Render. A escolha do usuário é custo zero e dados separados por dispositivo.

## Abordagens

1. **Neon gratuito:** tecnicamente preserva as contas entre dispositivos, mas ainda depende de um banco externo e de credenciais. Rejeitada pelo usuário.
2. **Arquivos JSON no Render:** remove o banco, mas os arquivos podem desaparecer em reinícios e deploys do plano gratuito. Insuficiente para manter as conquistas.
3. **IndexedDB por navegador + estado transitório no servidor** (escolhida): o navegador é a cópia durável. O servidor recebe os documentos ao entrar, mantém cache/arquivos só durante sua vida e devolve as alterações ao navegador autenticado. Sem sincronização entre dispositivos.

## Regras

- Nenhum cliente ou segredo de Postgres fica configurado no Render; o servidor usa `AdaptadorArquivo` local.
- IndexedDB guarda um pacote AES-GCM criptografado. A chave não exportável é derivada via PBKDF2 da senha digitada, fica apenas na memória da página e é descartada ao fechar/atualizar a aba. A senha e `password_hash` nunca ficam em claro no IndexedDB; o hash fica dentro do pacote criptografado para a restauração validar a senha após reinício.
- O login descriptografa o pacote com a senha digitada e o envia antes da autenticação. Se a conta não existir no servidor transitório, o servidor verifica a senha contra o hash do pacote e restaura os documentos ausentes; se já existir, não sobrescreve a conta atual e mescla saves mais novos sem substituir saves mais recentes do servidor. Depois valida o login normalmente.
- Após autenticar, o servidor devolve um snapshot da conta e das campanhas participantes, incluindo o hash somente dentro do transporte TLS; o navegador cifra tudo antes de gravar. Escritas posteriores de conta, jogo, grupo ou ponto são enviadas às sessões autenticadas afetadas e aplicadas em série ao pacote cifrado.
- Exclusões são propagadas como tombstones; pacotes restaurados nunca ressuscitam jogo apagado.
- O backup `.json.gz` existente pode ser escolhido na tela de conta após preencher apelido e senha. O navegador valida `format: legends-for-hire-documents-v1`, verifica a senha com o hash exportado, separa somente aquela conta e seus jogos e grava perfil, hash, saves, grupos e pontos cifrados na IndexedDB. O arquivo não é enviado como upload integral. Uma importação posterior mescla sem apagar documentos locais existentes.
- A sessão do tabuleiro em andamento permanece transitória no servidor. Se o processo reiniciar, a sala viva cai; o navegador conserva o último savegame recebido e pode continuar pela lista de jogos após novo login.
- Partidas multiplayer continuam em tempo real. Cada conta autenticada recebe cópias locais dos savegames dos quais participa; cada navegador mantém seu próprio backup.

## Limites e proteção contra perda

- Dados não aparecem em outro navegador/dispositivo automaticamente.
- Em um reinício, o servidor é reconstruído do pacote local descriptografado no próximo login. Saves com `updated` mais recente vencem; grupos e pontos ausentes são mesclados por chave.
- Antes de desativar a conexão Neon de produção, o jogador precisa importar para o navegador o backup local já criado. O banco existente não será apagado.
- Sem um navegador com o pacote local, não há como recuperar dados que só existam na memória temporária do Render; backups exportados continuam sendo a cópia de recuperação.

## Fora de escopo

- Armazenamento compartilhado entre navegadores ou dispositivos.
- Persistência da sala WebSocket viva após reinício do Render.
- Sincronização concorrente de campanha entre navegadores offline; ao restaurar campanha compartilhada, vence o savegame com `updated` mais recente.
