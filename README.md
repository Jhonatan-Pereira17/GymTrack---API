# 🏋️ GymTrack API

Sistema de gerenciamento de treinos e exercícios — projeto acadêmico desenvolvido com Node.js, Express e SQLite.

---

## 📋 Sobre o Projeto

O **GymTrack** é uma API REST que permite:

- Cadastrar e gerenciar **usuários**
- Cadastrar e gerenciar **exercícios** com grupo muscular
- Criar **treinos** personalizados por usuário
- Associar **exercícios a treinos** com séries, repetições e carga
- Registrar e consultar o **histórico de treinos realizados**
- Consumir tudo via **frontend moderno com Bootstrap**

---

## 🏗️ Arquitetura

O projeto segue **arquitetura em camadas** com os princípios **SOLID**:

```
Requisição HTTP
      ↓
   Router      → define a rota (Express Router)
      ↓
  Controller   → recebe req/res, delega ao Service
      ↓
   Service     → regra de negócio pura (sem Express, sem SQL)
      ↓
    Model      → SQL puro com SQLite
      ↓
   banco.db
```

### Por que essa separação?

| Princípio | Aplicação |
|-----------|-----------|
| **SRP** — Single Responsibility | Cada arquivo tem uma única responsabilidade |
| **DIP** — Dependency Inversion | Service depende de abstrações (Model), não do banco diretamente |

---

## 📁 Estrutura de Pastas

```
gymtrack-api/
│
├── src/
│   ├── controllers/       # Recebem req/res, chamam Services
│   ├── services/          # Regras de negócio
│   ├── models/            # SQL puro — acesso ao banco
│   ├── routes/            # Definição das rotas Express
│   ├── database/
│   │   └── schema.js      # Criação automática das tabelas
│   ├── db.js              # Conexão com o SQLite
│   └── app.js             # Configuração do Express + inicialização
│
├── frontend/
│   ├── index.html         # Dashboard principal
│   ├── api/               # Funções de comunicação com a API
│   ├── services/          # Lógica de negócio do frontend
│   ├── ui/                # Funções de manipulação do DOM
│   └── state/             # Estado global da aplicação
│
├── banco.db               # Gerado automaticamente (não vai ao Git)
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Como executar

### Pré-requisitos

- Node.js **22+** (necessário para `node:sqlite` nativo)
- npm

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/gymtrack-api.git

# 2. Entre na pasta
cd gymtrack-api

# 3. Instale as dependências
npm install

# 4. Inicie em modo desenvolvimento
npm run dev
```

### Acessar

| Recurso | URL |
|---------|-----|
| API | http://localhost:3000 |
| Health Check | http://localhost:3000/api/health |
| Frontend | http://localhost:3000 |

---

## 📡 Endpoints da API

### Usuários
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/usuarios` | Lista todos os usuários |
| POST | `/api/usuarios` | Cria um novo usuário |
| DELETE | `/api/usuarios/:id` | Remove um usuário |

### Exercícios
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/exercicios` | Lista todos os exercícios |
| POST | `/api/exercicios` | Cria um novo exercício |
| DELETE | `/api/exercicios/:id` | Remove um exercício |

### Treinos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/treinos` | Lista todos os treinos |
| POST | `/api/treinos` | Cria um novo treino |
| DELETE | `/api/treinos/:id` | Remove um treino |

### Itens do Treino
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/itens-treino/:treinoId` | Lista itens de um treino |
| POST | `/api/itens-treino` | Adiciona exercício ao treino |
| DELETE | `/api/itens-treino/:id` | Remove item do treino |

### Histórico
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/historico/:usuarioId` | Lista histórico do usuário |
| POST | `/api/historico` | Registra treino realizado |

---

## 🗄️ Banco de Dados

### Tabelas

```sql
usuarios (id, nome, email, criado_em)
exercicios (id, nome, grupo_muscular, descricao, criado_em)
treinos (id, usuario_id, nome, descricao, criado_em)
itens_treino (id, treino_id, exercicio_id, series, repeticoes, carga_kg)
historico_treinos (id, usuario_id, treino_id, data_execucao, observacoes)
```

### Convenções

| Contexto | Padrão | Exemplo |
|----------|--------|---------|
| Banco de dados | snake_case | `usuario_id`, `grupo_muscular` |
| API (JSON) | camelCase | `usuarioId`, `grupoMuscular` |

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Node.js | 22+ | Runtime JavaScript |
| Express | 4.x | Framework HTTP |
| node:sqlite | nativo | Banco de dados |
| cors | 2.x | Cross-Origin Resource Sharing |
| Bootstrap | 5.x | Estilização do frontend |
| nodemon | 3.x | Hot reload em desenvolvimento |

---

## 🌿 Branches Git

| Branch | Descrição |
|--------|-----------|
| `main` | Código estável em produção |
| `feature/usuarios` | CRUD de usuários |
| `feature/exercicios` | CRUD de exercícios |
| `feature/treinos` | CRUD de treinos |
| `feature/itens-treino` | Relacionamento treino/exercício |
| `feature/historico` | Registro de histórico |
| `feature/frontend` | Interface web |

---

## 📚 Conceitos Aplicados

- **REST API** com Express
- **SOLID** (SRP e DIP)
- **Arquitetura em camadas**
- **SQL puro** com SQLite
- **Foreign Keys** e integridade referencial
- **snake_case** no banco / **camelCase** na API
- **Frontend** consumindo API com fetch
- **Git** com branches e commits organizados

---

## 👨‍💻 Autor

Desenvolvido como projeto acadêmico.

---

## 📄 Licença

MIT