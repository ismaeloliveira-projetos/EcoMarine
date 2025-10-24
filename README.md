# EcoMarine

Aplicação web para conscientização sobre poluição marinha e extinção de espécies.

## Funcionalidades

- **Dashboard**: Visualização de dados sobre lixo plástico e espécies em perigo, conectados a um banco de dados PostgreSQL.
- **Fórum**: Sistema CRUD para usuários deixarem mensagens, com possibilidade de editar e deletar posts.
- **Mapa Interativo**: Mapa com marcadores de regiões afetadas.

## Tecnologias

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Banco de Dados**: PostgreSQL (via Prisma ORM)
- **Mapas**: Leaflet
- **Gráficos**: Recharts

## Instalação

1. Clone o repositório:

   ```bash
   git clone <url-do-repositorio>
   cd ecomarine
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Configure o banco de dados:

   - Instale PostgreSQL localmente ou use um serviço como Supabase.
   - Atualize a URL do banco em `prisma/schema.prisma` e `.env`.

4. Execute as migrações e seed:

   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. Execute o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Acesse `http://localhost:3000` no navegador.

## Estrutura do Projeto

- `src/app/`: Páginas Next.js (dashboard, forum, etc.)
- `src/components/`: Componentes reutilizáveis
- `src/data/`: Dados estáticos (agora conectados ao banco)
- `src/lib/`: Utilitários (Prisma client)
- `prisma/`: Schema e seeds do banco

## API Routes

- `GET/POST /api/forum`: CRUD de mensagens do fórum
- `GET/PUT/DELETE /api/forum/[id]`: Operações em post específico
- `GET /api/dashboard/plastic`: Dados de plástico por região
- `GET /api/dashboard/species`: Dados de espécies e extinção

## Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request
