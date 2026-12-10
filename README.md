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

Push em `main` e execução manual acionam o GitHub Actions: Node 22 instala dependências, executa lint/build e guarda `out/` como artifact. O job de deploy baixa esse artifact e usa rsync/SSH para publicar em `/home1/deyvid87/dmta.dev.br`, seguido de testes HTTP. O clone antigo não participa mais do deploy.

Siga [docs/deploy.md](docs/deploy.md) para configurar a chave e os cinco secrets SSH. Cada push em `main` publica automaticamente; não é necessária variável de ativação. Por decisão do proprietário, a publicação será feita sem backup do servidor. A branch `old` preserva o código Laravel anterior.

A URL oficial preservada é `https://dmta.com.br`. Os domínios `dmta.dev.br` e `dmta.com.br` apontam para a mesma pasta pública, conforme confirmado pelo proprietário. O workflow usa `https://dmta.com.br` nos testes. O formulário prepara uma mensagem no WhatsApp; não existe backend de e-mail. [O integrador anterior](docs/integrador-email.md) é documentação histórica.

A biblioteca pública e seu exportador estão documentados em [docs/padroes-para-ia.md](docs/padroes-para-ia.md).
