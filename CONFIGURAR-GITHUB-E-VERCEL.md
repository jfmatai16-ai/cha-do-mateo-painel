# Como Publicar o Banco Privado no GitHub + Painel na Vercel (Gratuito)

Este guia coloca no ar, sem digitar código, toda a estrutura privada de confirmações de presença:
- **Convite público (GitHub Pages):** continua público em `https://jfmatai16-ai.github.io/cha-do-mateo/` e envia confirmações pelo formulário interno (mantendo a música tocando).
- **Banco de dados no GitHub (Privado):** cada confirmação vira um arquivo `.json` na branch `dados` de um **repositório privado** (`jfmatai16-ai/cha-do-mateo-painel`), invisível para qualquer visitante da internet.
- **Painel Interativo Privado (Vercel gratuito):** abre no navegador com o mesmo visual **Safári Boho** do convite e exige **usuário e senha no servidor**, liberado apenas para **você** e a **2ª pessoa autorizada**.

---

## Passo 1 — Criar o repositório privado no GitHub

1. Entre em **https://github.com** logado na conta **`jfmatai16-ai`**.
2. Clique em **+** no topo direito → **New repository**.
3. Preencha:
   - **Repository name:** `cha-do-mateo-painel`
   - Marque obrigatoriamente como **Private** (Privado)
   - Clique em **Create repository**.
4. Na tela seguinte, clique em **"uploading an existing file"**.
5. Abra a pasta `kit-1-safari-boho\5-painel-rsvp-privado` no Windows Explorer e **arraste tudo que está dentro dela** para o GitHub:
   - pasta `api/`
   - pasta `lib/`
   - pasta `public/`
   - `package.json`, `vercel.json`, `.gitignore`, `.env.example`, `CONFIGURAR-GITHUB-E-VERCEL.md`
   *(Obs.: não arraste pastas ocultas como `.local-data`, caso apareçam).*
6. Clique em **Commit changes** na branch `main`.
7. *(Opcional, para a 2ª pessoa também ver os arquivos crus direto no GitHub):* no repositório `cha-do-mateo-painel`, abra **Settings → Collaborators → Add people** e adicione o usuário do GitHub da 2ª pessoa.

---

## Passo 2 — Gerar o Token Privado do GitHub (Fine-Grained Token)

Esse token permite que **apenas o servidor da Vercel** salve e leia as confirmações dentro desse único repositório privado:

1. No GitHub, clique na sua foto (canto superior direito) → **Settings**.
2. No menu lateral esquerdo, role até o fim e clique em **Developer settings**.
3. Clique em **Personal access tokens → Fine-grained tokens → Generate new token**.
4. Configure assim:
   - **Token name:** `cha-do-mateo-vercel`
   - **Expiration:** `90 days` (ou `Custom` para após `30/01/2027`)
   - **Repository access:** selecione **Only select repositories** e escolha **`cha-do-mateo-painel`**
   - Em **Permissions → Repository permissions**, abra **Contents** e selecione **Read and write** *(não precisa marcar nenhuma outra permissão)*.
5. Clique em **Generate token** e **copie o código gerado** (começa com `github_pat_...`) para usar no próximo passo.

---

## Passo 3 — Publicar o Painel na Vercel (Gratuito, usando sua conta GitHub)

1. Acesse **https://vercel.com** e clique em **Sign Up / Login → Continue with GitHub**.
2. Clique em **Add New... → Project**.
3. Na lista do GitHub, encontre o repositório privado **`cha-do-mateo-painel`** e clique em **Import** *(se ele não aparecer de primeira, clique em "Adjust GitHub App Permissions" e libere acesso ao repositório `cha-do-mateo-painel`)*.
4. Antes de clicar em Deploy, abra a seção **Environment Variables** e adicione uma por uma:

| Nome (`Key`) | Valor (`Value`) |
| --- | --- |
| `GITHUB_TOKEN` | Cole o token `github_pat_...` do Passo 2 |
| `GITHUB_OWNER` | `jfmatai16-ai` |
| `GITHUB_REPO` | `cha-do-mateo-painel` |
| `GITHUB_DATA_BRANCH` | `dados` |
| `SESSION_SECRET` | Crie uma frase longa aleatória com 30+ caracteres (ex.: misture letras, números e símbolos) |
| `ADMIN_1_USER` | Seu usuário para entrar no painel (ex.: `veronyca`) |
| `ADMIN_1_PASS` | Sua senha forte pessoal |
| `ADMIN_1_NAME` | Nome exibido na saudação (ex.: `Veronyca`) |
| `ADMIN_2_USER` | Usuário da 2ª pessoa autorizada (ex.: `eduardo`) |
| `ADMIN_2_PASS` | Senha forte da 2ª pessoa |
| `ADMIN_2_NAME` | Nome exibido para a 2ª pessoa (ex.: `Eduardo`) |
| `ALLOWED_ORIGINS` | `https://jfmatai16-ai.github.io` |

5. Clique em **Deploy** e aguarde cerca de **40 segundos**.
6. Quando concluir, a Vercel mostrará o endereço do seu painel privado (por padrão `https://cha-do-mateo-painel.vercel.app`, ou similar conforme o nome do projeto).

---

## Passo 4 — Ligar o Convite Público ao seu Painel na Vercel

1. Abra o link criado pela Vercel no navegador:
   - Se a URL for exatamente **`https://cha-do-mateo-painel.vercel.app`**, o arquivo `4-convite-web-interativo/index.html` **já está apontado para ela!**
   - Se a Vercel tiver criado um endereço diferente (ex.: `https://cha-do-mateo-painel-xyz.vercel.app`), abra `kit-1-safari-boho/4-convite-web-interativo/index.html`, procure `PROD_RSVP_API_URL` e troque apenas o domínio antes de `/api/rsvp`.
2. Suba o arquivo atualizado `4-convite-web-interativo/index.html` para o repositório público **`jfmatai16-ai/cha-do-mateo`** (GitHub Pages) e aguarde ~1 minuto.

---

## Como usar no dia a dia

- **Convidados:** abrem `https://jfmatai16-ai.github.io/cha-do-mateo/`, clicam em **Confirmar Presença**, preenchem **Nome completo**, **Telefone/WhatsApp** e **Acompanhantes** sem interromper a música do convite.
- **Somente você e a 2ª pessoa:** acessam `https://SEU-PAINEL.vercel.app/`, entram com seu usuário e senha individuais e visualizam:
  - Contadores animados, gráfico diário, gráfico de composição, busca rápida, filtros, botão direto para o WhatsApp do convidado, check-in no dia, edição/remoção, exportação **CSV (Excel)** e **Lista para a Portaria (Impressão)** com todos os nomes em ordem alfabética.
- **Backup cru no GitHub:** no repositório privado `jfmatai16-ai/cha-do-mateo-painel`, mude a branch de `main` para **`dados`** e abra a pasta `confirmacoes/` — cada confirmação fica gravada em um arquivo `.json` separado.
- **Segurança:** visitantes da internet que tentarem abrir o endereço da Vercel veem **apenas a tela de login**; a API `/api/admin/rsvps` responde `401 Não autorizado` sem cookie válido e o repositório no GitHub é **Private**.
