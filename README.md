<a id="topo"></a>

<!-- LOGO DO PROJETO -->
<br />
<div align="center">
  <a href="https://github.com/tiago3292/Kroma">
    <img src="logo.png" alt="Logo" width="80" height="80">
  </a>
  <h3 align="center">Kroma</h3>
  <p align="center">
    Agendador de conteúdo automatizado com IA para geração de textos e imagens
  </p>
</div>

<!-- TABELA DE CONTEÚDO -->
<details>
  <summary>Tabela de conteúdo</summary>
  <ol>
    <li>
      <a href="#sobre-o-projeto">Sobre o projeto</a>
      <ul>
        <li><a href="#funcionalidades">Funcionalidades</a></li>
        <li><a href="#feito-com">Tecnologias usadas</a></li>
        <li><a href="#estrutura">Estrutura do projeto</a></li>
      </ul>
    </li>
    <li>
      <a href="#comece-aqui">Comece aqui</a>
      <ul>
        <li><a href="#prerequisitos">Pré-requisitos</a></li>
      </ul>
    </li>
    <li>
      <a href="#instalacao">Instalação</a>
      <ul>
        <li><a href="#backend">Backend</a></li>
        <li><a href="#frontend">Frontend</a></li>
      </ul>
    </li>
    <li><a href="#uso">Uso</a></li>
    <li><a href="#conceitos">Conceitos usados</a></li>
    <li><a href="#decisoes">Decisões e limitações</a></li>
  </ol>
</details>

<!-- SOBRE O PROJETO -->
<h3 id="sobre-o-projeto">Sobre o projeto</h3>

<img src="screenshot.png" alt="Screenshot do Kroma">

O **Kroma** é um Micro SaaS de planejamento e agendamento de conteúdo para redes sociais com inteligência artificial. A partir de dois prompts fornecidos pelo usuário — um para imagem e outro para texto — a aplicação gera os conteúdos utilizando a API do **Google Gemini** (texto) e o cliente **Gradio / Hugging Face** (imagem), permitindo revisar, editar e agendar a publicação de cada post.

O projeto foi desenvolvido como parte de um desafio de aprendizado de 12 meses, com foco na construção de um produto estilo cliente/freelance: integração com APIs de terceiros, automação em segundo plano, usabilidade real, interface limpa e organização de arquitetura full-stack.

<h3 id="funcionalidades">Funcionalidades</h3>

- Criação de contas e autenticação via OAuth2 / JWT com rotas protegidas
- Criação de posts com geração automatizada de texto (Gemini) e imagem (Gradio)
- Dashboard organizado por status de publicação (`rascunho`, `agendado`, `publicado` e `falhou`)
- Visualização detalhada de cada post em modal central com preview da imagem, texto gerado e redes vinculadas
- Edição de texto e definição de data/hora de agendamento para posts com status `rascunho`, `agendado` ou `falhou`
- Exclusão de posts
- Publicação automática em segundo plano via **APScheduler** (verificação periódica de posts agendados cujo horário foi atingido)
- Página de edição de perfil para alterar `username`, `email` e ativar/desativar redes sociais integradas (Facebook, Instagram, X e LinkedIn)
- Aviso automático no detalhe do post caso nenhuma rede social esteja habilitada no perfil

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<h3 id="feito-com">Tecnologias usadas</h3>

* [![Python][Python]][Python-url]
* [![FastAPI][FastAPI]][FastAPI-url]
* [![PostgreSQL][PostgreSQL]][PostgreSQL-url]
* [![React][React.js]][React-url]
* [![TailwindCSS][TailwindCSS]][TailwindCSS-url]
* [![JavaScript][JavaScript]][JavaScript-url]

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<h3 id="estrutura">Estrutura do projeto</h3>

Estrutura do backend:
```
backend/
├── alembic/
│   ├── versions/                 # histórico de migrations do banco
│   └── env.py
├── alembic.ini
├── app/
│   ├── main.py                   # instancia FastAPI, CORS, lifespan, routers e arquivos estáticos
│   ├── api/
│   │   ├── deps.py               # get_db, get_current_user, oauth2_scheme
│   │   └── routes/
│   │       ├── auth.py           # /auth/register e /auth/token
│   │       ├── users.py          # /users/me (GET, PATCH, DELETE)
│   │       └── posts.py          # CRUD de /posts
│   ├── core/
│   │   ├── config.py             # configurações via Pydantic BaseSettings (.env)
│   │   ├── security.py           # hash de senha (Argon2/pwdlib) e criação de JWT
│   │   └── scheduler.py          # APScheduler (SQLAlchemyJobStore) + lifespan
│   ├── crud/
│   │   ├── user.py               # operações de usuário no banco
│   │   └── post.py               # operações de post no banco
│   ├── db/
│   │   ├── base.py               # Base declarativa do SQLAlchemy
│   │   └── session.py            # engine e SessionLocal
│   ├── models/
│   │   ├── user.py               # tabela users
│   │   └── post.py               # tabela posts e relacionamento com User
│   ├── schemas/                  # schemas Pydantic (request/response)
│   │   ├── user.py
│   │   ├── post.py
│   │   └── token.py
│   ├── services/
│   │   └── ai_service.py         # integração com Google Gemini (texto) e Gradio (imagem)
│   └── static/                   # diretório onde as imagens geradas são armazenadas e servidas
├── tests/                        # scripts de teste (APScheduler, Gemini, Hugging Face, datetime)
├── .env
└── requirements.txt
```

Estrutura do frontend:
```
frontend/
├── src/
│   ├── main.jsx                  # entry point, envolve o App com AuthProvider
│   ├── App.jsx                   # define rotas públicas e protegidas
│   ├── index.css                 # importação do Tailwind CSS
│   ├── api/
│   │   ├── axios.js              # instância do Axios com baseURL e interceptor de token
│   │   ├── auth.js               # registerUser(), loginUser()
│   │   ├── users.js              # getCurrentUser(), updateUser(), deleteUser()
│   │   └── posts.js              # getPosts(), getPost(), createPost(), updatePost(), deletePost()
│   ├── context/
│   │   └── AuthContext.jsx       # estado global de autenticação (token, user, login, logout)
│   ├── components/
│   │   ├── Navbar.jsx            # barra superior com atalho de novo post, perfil e logout
│   │   ├── PrivateRoute.jsx      # protege rotas que exigem autenticação
│   │   ├── PostCard.jsx          # cartão de post exibindo status, prévia e agendamento
│   │   └── PostModal.jsx         # modal central para visualizar, editar, agendar e excluir post
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx     # saudação e listagem de posts agrupados por status
│   │   ├── ProfilePage.jsx       # edição de usuário/e-mail e toggles de redes sociais
│   │   └── CreatePostPage.jsx    # formulário de prompts para imagem e texto
│   └── hooks/
│       └── useAuth.js            # hook de conveniência para acessar o AuthContext
├── index.html
├── package.json
└── vite.config.js
```

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<!-- GETTING STARTED -->
<h3 id="comece-aqui">Comece aqui</h3>

As instruções a seguir mostram como configurar e executar o projeto localmente em ambiente de desenvolvimento.

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<h3 id="prerequisitos">Pré-requisitos</h3>

- <a href="https://www.python.org/downloads">Python 3.12+</a>
- <a href="https://nodejs.org/pt-br/download">Node.js 18+</a>
- <a href="https://www.postgresql.org/download">PostgreSQL</a>
- Chaves de API para <a href="https://aistudio.google.com/">Google Gemini</a> e <a href="https://huggingface.co/settings/tokens">Hugging Face</a> (para geração real de texto e imagem)

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<h3 id="instalacao">Instalação</h3>

Clone o repositório:

```sh
git clone https://github.com/tiago3292/Kroma.git
cd Kroma
```

<h3 id="backend">Backend</h3>

1. Crie e ative o ambiente virtual:
```sh
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows com Git Bash
# .\venv\Scripts\Activate.ps1 # Windows com PowerShell
# source venv/bin/activate    # Linux/macOS
```

2. Instale as dependências:
```sh
pip install -r requirements.txt
```

3. Configure as variáveis de ambiente criando o arquivo `.env` na pasta `backend/`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/kroma
SECRET_KEY=sua_chave_secreta_aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
GEMINI_API_KEY=sua_chave_do_gemini
HF_TOKEN=seu_token_huggingface
```

4. Aplique as migrations no banco de dados:
```sh
alembic upgrade head
```

5. Inicie o servidor FastAPI:
```sh
uvicorn app.main:app --reload
```

<h3 id="frontend">Frontend</h3>

1. Em outro terminal, acesse a pasta `frontend/` e instale as dependências:
```sh
cd frontend
npm install
```

2. Inicie o servidor de desenvolvimento:
```sh
npm run dev
```

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<!-- USAGE EXAMPLES -->
<h3 id="uso">Uso</h3>

Com o backend e o frontend em execução, acesse no navegador:

API (Backend):
```
http://localhost:8000/docs   # Swagger UI
http://localhost:8000/redoc  # ReDoc
```

Aplicativo (Frontend):
```
http://localhost:5173
```

Fluxo básico de uso:
1. Crie uma conta em `/register` e faça login em `/login`.
2. Acesse **Editar Perfil** na barra superior para habilitar as redes sociais desejadas (Facebook, Instagram, X, LinkedIn).
3. Clique em **+ Novo Post**, informe o prompt de imagem e o prompt de texto e gere o rascunho.
4. No **Dashboard**, clique no cartão do post para revisar o conteúdo, ajustar o texto e definir a data/hora de agendamento.
5. O scheduler em background verifica periodicamente os posts com status `agendado` e atualiza para `publicado` quando chega o horário configurado.

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<!-- CONCEITOS USADOS -->
<h3 id="conceitos">Conceitos usados</h3>

- Arquitetura em camadas no FastAPI (`models`, `schemas`, `crud`, `services`, `api/routes`)
- Migrations de banco de dados com **Alembic** e relacionamento com exclusão em cascata (`ondelete="CASCADE"`) no SQLAlchemy
- Autenticação OAuth2 Password Flow com tokens JWT (`PyJWT`) e hashing seguro de senhas (`pwdlib` / Argon2)
- Configuração tipada com **Pydantic Settings** (`BaseSettings`)
- Integração com APIs externas de IA: **Google GenAI** (`google-genai`) para texto e **Gradio Client** (`gradio_client`) para geração e salvamento de imagens estáticas
- Tarefas agendadas em background com **APScheduler** (`BackgroundScheduler` + `SQLAlchemyJobStore`) integrado ao `lifespan` do FastAPI
- Servindo arquivos estáticos (`/static`) diretamente pelo FastAPI
- CORS configurado para comunicação segura com o frontend
- React 19 + React Router v7 com rotas protegidas (`PrivateRoute`) e estado global via Context API (`AuthContext`)
- Instância centralizada do Axios com interceptor de autorização (`Bearer token`)
- Estilização responsiva e consistente com **Tailwind CSS v4**

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<h3 id="decisoes">Decisões e limitações</h3>

**Decisões**

- **APScheduler com `SQLAlchemyJobStore`**: permite persistir e gerenciar jobs diretamente no PostgreSQL junto ao ciclo de vida (`lifespan`) do FastAPI, sem exigir uma infraestrutura separada de filas neste estágio.
- **Armazenamento local de imagens em `app/static`**: simplifica o fluxo de geração via Gradio e exibição imediata no frontend sem depender de buckets externos (S3/Cloudinary).
- **Redes sociais no `localStorage`**: como este projeto é um protótipo de Micro SaaS, os toggles de integração de redes sociais (Facebook, Instagram, X e LinkedIn) são simulados no navegador sem OAuth externo com as plataformas.

**Limitações conhecidas e próximos passos**

- A publicação efetiva nas APIs oficiais de Facebook, Instagram, X e LinkedIn ainda é simulada (transição de status pelo scheduler).
- Em `app/crud/post.py`, a geração via IA pode estar alternada com valores de teste durante o desenvolvimento local; basta habilitar as chamadas a `gemini_text()` e `gradio_image()` para usar as APIs reais.
- **Evolução futura**: integração OAuth real com redes sociais, armazenamento de mídia em nuvem, histórico detalhado de erros de publicação por rede e suíte automatizada de testes end-to-end.

<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<!-- CONTATO -->
### Contato
[![Linkedin][Linkedin]][Linkedin-url]
<p align="right">(<a href="#topo">Voltar ao topo</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[Python]: https://img.shields.io/badge/Python-14354C?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[FastAPI]: https://img.shields.io/badge/FastAPI-009485.svg?logo=fastapi&logoColor=white
[FastAPI-url]: https://fastapi.tiangolo.com/
[PostgreSQL]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com/
[JavaScript]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[JavaScript-url]: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript
[Linkedin]: https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white
[Linkedin-url]: https://www.linkedin.com/in/tiagosantos92/
