# CineLista

Mini catálogo de filmes e séries desenvolvido para a Prova Prática de Web III (FAETERJ Barra Mansa).

## Integrante
- Liz Bárbara Santos Pereira 
- Lais Silva de Paiva

## Descrição
Aplicação web para gerenciar uma lista pessoal de filmes e séries, permitindo cadastrar, listar, filtrar por tipo (todos, filmes ou séries), editar, excluir e marcar/desmarcar títulos como assistidos.

## Tecnologias Utilizadas
- Next.js (App Router)
- JavaScript puro
- CSS puro (`globals.css`)
- PostgreSQL no NeonDB (`@neondatabase/serverless`)

## Como rodar localmente

1. Clone o repositório e entre na pasta:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd cinelista
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Preencha `DATABASE_URL` no `.env.local` com a string de conexão do seu banco no NeonDB.

4. Crie a tabela no banco de dados:
   - Acesse o **SQL Editor** do seu projeto em [neon.tech](https://neon.tech).
   - Copie e execute o script SQL disponível em `db/schema.sql`.

5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000` no navegador.

## Link do Deploy
- https://cine-lista-liz-e-lais.vercel.app/
