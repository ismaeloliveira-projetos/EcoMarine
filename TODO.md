# TODO: Implementar CRUD no Fórum e Conectar Dashboard ao PostgreSQL

## Passos para Implementação

### 1. Configurar PostgreSQL e Dependências

- [ ] Instalar dependências: `pg` (PostgreSQL client), `prisma` ou `drizzle` para ORM (escolher Prisma para simplicidade).
- [ ] Configurar conexão com PostgreSQL local ou remoto.
- [ ] Criar schema do banco: tabelas para mensagens (forum_posts) e dados do dashboard (plastic_data, species_data).

### 2. Implementar CRUD no Fórum

- [ ] Modificar `src/app/forum/page.tsx` para buscar mensagens do banco ao carregar.
- [ ] Atualizar `src/components/forumform.tsx` para salvar nova mensagem no banco.
- [ ] Modificar `src/components/forumpost.tsx` para permitir editar e deletar mensagens (adicionar botões e lógica).
- [ ] Implementar API routes no Next.js para CRUD: `/api/forum` (GET, POST, PUT, DELETE).

### 3. Conectar Dashboard ao Banco

- [ ] Modificar `src/app/dashboard/page.tsx` para buscar dados de plástico e espécies do banco em vez de arquivos estáticos.
- [ ] Atualizar `src/data/plastic.ts` e `src/data/species.ts` para serem funções que consultam o banco, ou remover e integrar diretamente no dashboard.
- [ ] Implementar API routes para dashboard: `/api/dashboard/plastic` e `/api/dashboard/species`.

### 4. Testes e Ajustes

- [ ] Testar criação, edição e exclusão de mensagens no fórum.
- [ ] Verificar se o dashboard exibe dados precisos do banco.
- [ ] Ajustar UI/UX conforme necessário (ex: feedback de sucesso/erro).

### 5. Finalização

- [ ] Limpar código, remover arquivos desnecessários.
- [ ] Documentar mudanças no README.md se necessário.
