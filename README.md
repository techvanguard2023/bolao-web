# Bolão Web

Frontend em Next.js 15 (App Router) + TypeScript para gestão multi-tenant de
bolões de loteria (Mega-Sena e demais modalidades da Caixa). Consome uma API
Laravel com autenticação via Sanctum (Bearer token).

## Como rodar

```bash
npm install
# edite API_BASE_URL_LOCAL no .env se a API Laravel não estiver em http://localhost/api
npm run dev
```

A aplicação sobe em `http://localhost:3000`. As rotas sob `/dashboard` exigem
autenticação (ver `src/middleware.ts`).

## Variáveis de ambiente

Ficam em um único arquivo `.env`, versionado e sem segredos:

- `API_BASE_URL_LOCAL`: API Laravel usada em `npm run dev`.
- `API_BASE_URL_PROD`: API Laravel usada no site publicado.

A escolha é automática (`src/shared/config/api-base-url.ts`). As duas são usadas
apenas no servidor (Server Components, Route Handlers e Server Actions) — nunca
são expostas ao navegador.

## Autenticação

O token Sanctum retornado pela API é armazenado em um cookie **httpOnly**
(`session_token`), setado por Server Actions (`features/auth-login`,
`features/auth-register`) ou, alternativamente, pelas Route Handlers em
`src/app/api/auth/*` (mantidas como opção documentada no próprio código).
Como o cookie é httpOnly, componentes client-side nunca têm acesso direto ao
token: mutações feitas a partir do browser passam por rotas BFF do próprio
Next.js (`src/app/api/...`), que leem o cookie no servidor e repassam a
chamada para a API Laravel com o header `Authorization: Bearer`.

## Estrutura de pastas (Feature-Sliced Design adaptado ao App Router)

- `src/app/` — rotas do App Router (layouts, pages, route handlers). Os
  arquivos de rota são finos: só compõem widgets/features.
- `src/widgets/` — composições de features em blocos de UI (ex:
  `bolao-list`, `bolao-form`, `dashboard-shell`, `participante-table`,
  `cota-table`, `jogo-table`, `resultado-card`).
- `src/features/` — lógica de negócio por ação (ex: `auth-login`,
  `auth-register`, `create-bolao`, `register-cota`, `refresh-resultado`,
  `manage-participante`, `manage-jogo`). Cada feature tem `model/` (hooks,
  schemas, server actions) e, quando necessário, `ui/`.
- `src/entities/` — modelos de domínio (`model/types.ts`) e funções de API
  puras por entidade (`api/*.ts`), usadas em Server Components/Route
  Handlers via o cliente HTTP compartilhado.
- `src/shared/` — cliente HTTP (`shared/api`), componentes de UI
  (`shared/ui`), utilitários (`shared/lib`) e configuração (`shared/config`,
  ex: lista de modalidades da Caixa).

Evitamos barrel files (`index.ts`); os imports apontam direto para o arquivo.

## Componentes de UI (`src/shared/ui`)

Componentes do [shadcn/ui](https://ui.shadcn.com) (estilo `new-york`, com Radix)
e ícones do [Lucide](https://lucide.dev) (`lucide-react`). O `components.json`
aponta os aliases para `src/shared/ui` e `src/shared/lib/cn`.

O projeto usa Tailwind 3, então adicione componentes com a versão do CLI
compatível (a mais recente é voltada ao Tailwind 4):

```bash
npx shadcn@2.3.0 add checkbox
```

## Modalidades suportadas

Mega-Sena, Lotofácil, Quina, Lotomania, Dupla-Sena, Timemania, Dia de Sorte,
Super Sete, +Milionária e Federal — ver `src/shared/config/modalidades.ts`.

## Limitações conhecidas

- Este projeto foi criado sem acesso à rede: `node_modules` não existe e o
  build/lint/dev nunca foram executados. Rode `npm install` e confira os
  tipos (`npm run build`) antes de usar em produção.
- A API Laravel (`API_BASE_URL_LOCAL` e `API_BASE_URL_PROD`) é assumida conforme o contrato descrito no
  pedido original; ajuste os tipos em `entities/*/model/types.ts` caso o
  backend real retorne um formato diferente.
- Upload de avatar, recuperação de senha e outras telas de conta não fazem
  parte deste escopo inicial.
