# Deploy estático na HostGator

## 1. Conferir destino e preservar o site atual

O destino fixo é `/home1/deyvid87/dmta.dev.br`, usuário `deyvid87`. Conforme confirmado pelo proprietário, `dmta.dev.br` funciona e `dmta.com.br` aponta para essa mesma pasta. Uma publicação nesse destino atualiza o site servido pelos dois domínios. A URL oficial no código permanece `https://dmta.com.br`; use esse endereço no smoke test (`DEPLOY_URL`).

Não houve acesso ao servidor nesta migração. Antes de habilitar deploy, confira pelo Gerenciador de Arquivos (habilite mostrar arquivos ocultos) todo o conteúdo da pasta pública. O workflow preserva `.well-known/`, `cgi-bin/`, `error_log` e `.user.ini`. Identifique outros arquivos gerenciados pela hospedagem ou de outros sistemas e acrescente exclusões ao rsync antes de continuar. Não use `--delete-excluded`.

Por decisão do proprietário, não será feito backup do servidor. O rsync com `--delete` remove da pasta pública os arquivos antigos ausentes em `out/` (incluindo `index.php`, `build/` e `css/`), respeitando as exclusões acima. A substituição foi autorizada. A branch `old` preserva o último código Laravel (`035644e`), mas não contém arquivos privados ou dados do servidor.

## 2. Criar e autorizar uma chave exclusiva

No seu computador, gere uma chave exclusiva para este deploy (não reutilize sua chave pessoal). A chave usada pelo Actions precisa funcionar sem senha interativa; deixe a passphrase vazia:

```sh
ssh-keygen -t ed25519 -C 'github-actions-dmta' -f ~/.ssh/dmta_deploy
```

Isso cria a chave privada `~/.ssh/dmta_deploy` e a pública `~/.ssh/dmta_deploy.pub`. Nunca envie a privada ao repositório ou ao chat.

No cPanel: **Acesso SSH > Gerenciar chaves SSH > Importar chave**. Cole somente a chave pública, importe, depois clique em **Gerenciar > Autorizar**. Confirme com o suporte se o acesso SSH está habilitado para o plano e se `rsync` está disponível. A porta costuma ser 2222, mas confirme o hostname e a porta no painel/suporte.

Obtenha a identificação do servidor no seu computador:

```sh
ssh-keyscan -p 2222 <host> > dmta_known_hosts
ssh-keygen -lf dmta_known_hosts
```

Compare as impressões digitais com as fornecidas pelo suporte/painel por um canal confiável. `ssh-keyscan` sozinho não autentica o servidor. Use o mesmo hostname e porta nos secrets. Nunca desative a verificação de host.

## 3. Configurar GitHub

No repositório, abra **Settings > Secrets and variables > Actions > Secrets > New repository secret** e crie:

| Secret | Conteúdo |
| --- | --- |
| `DEPLOY_HOST` | Hostname SSH da HostGator, sem protocolo, caminho ou porta |
| `DEPLOY_PORT` | Porta SSH confirmada, normalmente `2222` |
| `DEPLOY_USER` | `deyvid87` |
| `DEPLOY_SSH_KEY` | Conteúdo completo da chave privada, incluindo BEGIN/END e quebras de linha |
| `DEPLOY_KNOWN_HOSTS` | Conteúdo completo do arquivo `dmta_known_hosts`, após validar as impressões digitais |

## 4. Primeira execução e rotina

Depois de cadastrar os cinco secrets, cada push em `main` executa build e deploy automaticamente. Não há variável de ativação nem aprovação de environment exigida pelo workflow. O smoke test usa `https://dmta.com.br` diretamente.

Em **Actions > Build e deploy HostGator**, acompanhe a execução. Para repetir manualmente, use **Run workflow** selecionando `main`. Se o botão não aparecer porque `master` ainda é o padrão, use:

```sh
gh workflow run deploy.yml --repo deyvidspindola/dmta.dev.br --ref main
```

O job publica somente `out/`, incluindo `.htaccess`, e verifica `/` (200), `/servicos` (301 sem seguir redirecionamentos) e `/padroes/` (200). Confira também o formulário de WhatsApp no navegador. O clone Laravel não participa da publicação.

Se faltarem secrets ou o SSH não estiver configurado, o job falhará; cadastre-os e execute novamente. Não é necessário Node na hospedagem, apenas Apache, SSH e rsync.

Execuções são serializadas e não são canceladas no meio da transferência. O rsync não é uma troca atômica: pode haver breve mistura de versões durante a cópia. Se o smoke test falhar, os arquivos já terão sido publicados: confira domínio, certificado, `.htaccess`, módulos Apache e permissões. Para interromper publicações, desabilite o workflow na aba Actions.

Para voltar a uma versão Next, reverta o commit em `main` e publique novamente. A branch `old` serve para consultar o Laravel anterior; ela não é publicada automaticamente.

## Clone antigo e branch padrão

O clone `/home1/deyvid87/app/dmta.dev.br` pode permanecer parado; não execute mais `git pull` nem `scripts/sync-public-assets.sh` nele. Quando quiser arquivá-lo, confirme que nenhum cron, domínio ou processo depende dele, gere e confira um tar desse diretório e guarde uma cópia fora do servidor. A remoção ou mudança de nome fica para uma ação futura autorizada.

Recomenda-se **Settings > Branches > Default branch > main** (em algumas versões, **Settings > General > Default branch**), após revisar proteções e integrações. Isso alinha PRs e execução manual ao trabalho real. Não é necessário atualizar `master`; se optar por isso, revise a divergência em um PR separado. Nenhuma configuração de branches foi alterada nesta tarefa.
