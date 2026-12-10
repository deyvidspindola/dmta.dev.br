# Site DMTA

Site Next.js 16, React 19, TypeScript e Tailwind 4. O export estático roda em Apache sem Node, PHP ou banco no servidor.

## Desenvolvimento

Use Node 22 com npm:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

O desenvolvimento abre em http://localhost:3000. O build gera `out/`; o preview abre em http://localhost:4321 e depende de Python 3. Esse servidor de preview não interpreta `.htaccess`: redirecionamentos e página de erro Apache devem ser verificados na hospedagem.

`next.config.ts` usa `output: "export"`, `trailingSlash: true` e imagens sem otimização no servidor. Assets em `public/`, inclusive `.htaccess` e `padroes/`, acompanham o export. Não publique `.env`, dependências ou arquivos fonte.

## Publicação

Push em `main` e execução manual acionam o GitHub Actions: Node 22 instala dependências, executa lint/build e guarda `out/` como artifact. Quando habilitado, o job de deploy baixa esse artifact e usa rsync/SSH para publicar em `/home1/deyvid87/dmta.dev.br`, seguido de testes HTTP. O clone antigo não participa mais do deploy.

Siga [docs/deploy.md](docs/deploy.md) para configurar chave, secrets, domínio, backup e autorização da primeira publicação. O deploy começa desabilitado (`DEPLOY_ENABLED` ausente). Não habilite antes de confirmar o backup e a exclusão dos arquivos antigos.

A URL oficial preservada é `https://dmta.com.br`. Os domínios `dmta.dev.br` e `dmta.com.br` apontam para a mesma pasta pública, conforme confirmado pelo proprietário. Configure `DEPLOY_URL=https://dmta.com.br` para os testes. O formulário prepara uma mensagem no WhatsApp; não existe backend de e-mail. [O integrador anterior](docs/integrador-email.md) é documentação histórica.

A biblioteca pública e seu exportador estão documentados em [docs/padroes-para-ia.md](docs/padroes-para-ia.md).
