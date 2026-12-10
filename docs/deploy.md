# Deploy estático na HostGator

## 1. Conferir destino e preservar o site atual

O destino fixo é `/home1/deyvid87/dmta.dev.br`, usuário `deyvid87`. O nome dessa pasta e do repositório não comprova qual domínio está vinculado. No cPanel, abra **Domínios** e confira a raiz de documento de `dmta.com.br` e `dmta.dev.br`, incluindo aliases e redirecionamentos. A URL oficial no código continua `https://dmta.com.br`; não foi alterada. Defina o domínio HTTPS que atende diretamente essa pasta para o smoke test. Se houver redirecionamento de domínio, use o destino final para a home responder 200.

Não houve acesso ao servidor nesta migração. Antes de habilitar deploy, confira pelo Gerenciador de Arquivos (habilite mostrar arquivos ocultos) todo o conteúdo da pasta pública. O workflow preserva `.well-known/`, `cgi-bin/`, `error_log` e `.user.ini`. Identifique outros arquivos gerenciados pela hospedagem ou de outros sistemas e acrescente exclusões ao rsync antes de continuar. Não use `--delete-excluded`.

Faça o backup por SSH antes da primeira publicação:

```sh
tar -czf ~/backup-dmta-laravel-$(date +%F).tar.gz /home1/deyvid87/dmta.dev.br /home1/deyvid87/app/dmta.dev.br
```

Confira o arquivo com `tar -tzf ~/backup-dmta-laravel-AAAA-MM-DD.tar.gz` (substitua pela data) e baixe uma cópia para seu computador. O aviso de remoção da barra inicial pelo tar é normal.

**A primeira sincronização com `--delete` apagará os arquivos antigos da pasta pública, incluindo `index.php`, `build/`, `css/` e demais arquivos ausentes no export, exceto as exclusões configuradas. É necessária sua confirmação explícita após o backup, antes de habilitar o deploy.** Não ative a variável de liberação até confirmar essa operação. Não houve publicação nesta tarefa.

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

Em **Variables**, crie `DEPLOY_URL` com o domínio HTTPS confirmado na etapa 1, sem barra final (por exemplo `https://dmta.com.br`, somente se ele atender essa pasta). Deixe `DEPLOY_ENABLED` ausente por enquanto.

Em **Settings > Environments**, crie `production`. Se o plano permitir, configure required reviewers para aprovar publicações e limite a branch a `main`. A trava inicial também funciona sem esse recurso: o job só publica com a variável de repositório `DEPLOY_ENABLED` igual a `true`. Secrets ausentes não são um mecanismo de autorização.

## 4. Primeira execução e rotina

1. Revise e faça merge do PR para `main` quando estiver pronto. O push executará o build; o deploy continuará pulado enquanto não estiver habilitado.
2. Confirme o domínio, inventário de arquivos, exclusões e backup. Confirme explicitamente que autoriza apagar os arquivos antigos da pasta pública com rsync.
3. Só então crie `DEPLOY_ENABLED` com valor `true` em **Variables**.
4. Em **Actions > Build e deploy HostGator > Run workflow**, selecione `main` e execute. Se `master` ainda for o padrão e o botão não aparecer, use GitHub CLI autenticado: `gh workflow run deploy.yml --repo deyvidspindola/dmta.dev.br --ref main`.
5. Acompanhe build/deploy e, se configurada, aprove a execução do environment `production`. O artifact inclui `.htaccess`; o rsync copia o conteúdo de `out/`, inclusive arquivos ocultos, para a pasta pública.
6. Verifique os logs: `/` precisa retornar 200, `/servicos` 301 sem seguir o redirect, `/padroes/` 200. Confira visualmente o site e o formulário de WhatsApp.

Após habilitar, todo push em `main` publica automaticamente (sujeito às aprovações do environment). Execuções são serializadas; não são canceladas no meio da transferência. O rsync não é uma troca atômica de diretórios: pode haver breve mistura de versões durante a cópia. Se o smoke test falhar, os arquivos já terão sido publicados: examine domínio, certificado, `.htaccess`, módulos Apache e permissões. Para interromper futuras publicações, mude `DEPLOY_ENABLED` para `false`.

Para voltar a uma versão Next, reverta o commit em `main` e publique novamente. Para recuperar Laravel, desabilite o deploy, extraia o backup em uma pasta temporária e restaure a pasta pública pelo cPanel/SSH após revisar os caminhos; não extraia às cegas sobre a produção.

## Clone antigo e branch padrão

O clone `/home1/deyvid87/app/dmta.dev.br` pode permanecer parado; não execute mais `git pull` nem `scripts/sync-public-assets.sh` nele. Quando quiser arquivá-lo, confirme que nenhum cron, domínio ou processo depende dele, gere e confira um tar desse diretório e guarde uma cópia fora do servidor. A remoção ou mudança de nome fica para uma ação futura autorizada.

Recomenda-se **Settings > Branches > Default branch > main** (em algumas versões, **Settings > General > Default branch**), após revisar proteções e integrações. Isso alinha PRs e execução manual ao trabalho real. Não é necessário atualizar `master`; se optar por isso, revise a divergência em um PR separado. Nenhuma configuração de branches foi alterada nesta tarefa.
