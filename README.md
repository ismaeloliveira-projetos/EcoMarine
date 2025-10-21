EcoMarine

EcoMarine é uma aplicação web interativa que visa conscientizar sobre o impacto do lixo nos oceanos e a conservação das espécies marinhas. A plataforma combina:

Um mapa interativo com dados de poluição plástica e espécies em risco;

Um dashboard com gráficos mostrando toneladas de lixo por região e espécies ameaçadas;

Um fórum para biólogos, estudantes e entusiastas compartilharem ideias e discutir soluções.

Tecnologias Utilizadas

Next.js 13 (App Router) com TypeScript

React + React Hooks

Tailwind CSS para estilização responsiva

React Leaflet para mapas interativos

Recharts para gráficos de barras

Vercel/Next.js para hospedagem (opcional)

Funcionalidades
Mapa Interativo

Bolhas vermelhas representam toneladas de plástico por região.

Marcadores circulares indicam espécies em risco com cores de acordo com a ameaça.

Botões de controle para mostrar/ocultar plástico e espécies.

Fundo de página estilo oceano com overlay semi-transparente.

Dashboard

Cards com métricas principais: total de plástico, espécies em perigo, regiões monitoradas.

Gráficos de barras com dados de plástico e espécies por região.

Estilo clean e cores acessíveis para melhor leitura.

Fórum

Usuários podem criar posts com título e conteúdo.

Postagens aparecem em uma lista reversa (mais recentes primeiro).

Interface com cores harmonizadas à paleta do site (fundo semi-transparente + texto legível).

Mensagem de confirmação ao enviar post.

Estrutura do Projeto

eco-marine/
│
├─ public/
│   ├─ imagens/
│   │   ├─ tarta.jpg       # Fundo do mapa
│   │   └─ lixo.jpg        # Fundo do fórum
│   └─ ...
│
├─ src/
│   ├─ app/
│   │   ├─ page.tsx        # Home e mapa interativo
│   │   ├─ dashboard/
│   │   │   └─ page.tsx    # Dashboard com gráficos
│   │   └─ forum/
│   │       └─ page.tsx    # Página do fórum
│   │
│   ├─ components/
│   │   ├─ impactcard.tsx  # Card de métricas
│   │   ├─ forumform.tsx   # Formulário do fórum
│   │   ├─ forumpost.tsx   # Componente de postagem
│   │   └─ mapleaflet.tsx  # Mapa interativo
│   │
│   ├─ data/
│   │   ├─ plastic.ts       # Dados do lixo
│   │   └─ species.ts       # Dados das espécies
│   │
│   └─ styles/
│       └─ globals.css
│
├─ package.json
├─ tailwind.config.js
├─ tsconfig.json
└─ README.md
Instalação

Clone o repositório:

git clone https://github.com/seuusuario/eco-marine.git
cd eco-marine


Instale dependências:

npm install


Rode o projeto em modo de desenvolvimento:

npm run dev


Abra no navegador:

http://localhost:3000

Uso

Mapa: explore regiões clicando nas bolhas ou marcadores para obter mais informações.

Dashboard: visualize o total de plástico e espécies ameaçadas.

Fórum: role para baixo, insira título e comentário e poste para contribuir com a comunidade.

Paleta de Cores

Fundo do oceano: imagem realista + overlay preto 30%

Cards: cores suaves (bg-red-50, bg-orange-50, bg-blue-50)

Texto: legível sobre fundo semi-transparente (text-white, text-black)

Botões: destaque azul e transições suaves (bg-blue-600, hover:bg-blue-700)

Próximos Passos / Melhorias

Adicionar autenticação de usuários para fórum.

Salvar posts em um banco de dados (Firebase, Supabase ou PostgreSQL).

Implementar filtragem e busca no fórum.

Melhorar responsividade do mapa e dashboard para dispositivos móveis.

Integrar API de dados ambientais em tempo real.

Licença

Este projeto é open source e pode ser usado para fins educacionais e de conscientização ambiental.
