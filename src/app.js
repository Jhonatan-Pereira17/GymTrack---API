// src/app.js
// Responsabilidade: configurar o Express e iniciar o servidor
// Ponto de entrada da aplicação

import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Importa a função que cria as tabelas
import { criarTabelas } from "./database/schema.js";

// Recria __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─────────────────────────────────────────────
// 1. Inicializa o banco (cria tabelas se não existirem)
// Deve ser feito ANTES de iniciar o servidor
// ─────────────────────────────────────────────
criarTabelas();

// ─────────────────────────────────────────────
// 2. Cria a aplicação Express
// ─────────────────────────────────────────────
const app = express();

// ─────────────────────────────────────────────
// 3. Middlewares globais
// ─────────────────────────────────────────────

// Permite que o frontend (outra porta/origem) acesse a API
app.use(cors());

// Interpreta o body das requisições como JSON
app.use(express.json());

// Serve os arquivos estáticos do frontend
// Qualquer arquivo em /frontend será acessível via navegador
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ─────────────────────────────────────────────
// 4. Rota de health check (teste de funcionamento)
// Boa prática: sempre ter uma rota /health ou /status
// ─────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    sistema: "GymTrack API",
    versao: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────
// 5. Rotas da aplicação (serão adicionadas nas próximas etapas)
// ─────────────────────────────────────────────
// import usuariosRoutes from "./routes/usuarios.routes.js";
// import exerciciosRoutes from "./routes/exercicios.routes.js";
// import treinosRoutes from "./routes/treinos.routes.js";
// import itensTreinoRoutes from "./routes/itensTreino.routes.js";
// import historicoRoutes from "./routes/historico.routes.js";

// app.use("/api/usuarios", usuariosRoutes);
// app.use("/api/exercicios", exerciciosRoutes);
// app.use("/api/treinos", treinosRoutes);
// app.use("/api/itens-treino", itensTreinoRoutes);
// app.use("/api/historico", historicoRoutes);

// ─────────────────────────────────────────────
// 6. Middleware de rota não encontrada (404)
// Deve ficar DEPOIS de todas as rotas
// ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    erro: "Rota não encontrada",
    rota: req.originalUrl,
  });
});

// ─────────────────────────────────────────────
// 7. Middleware de erro global
// Captura qualquer erro lançado nas rotas/controllers
// ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌ Erro interno:", err.message);
  res.status(500).json({
    erro: "Erro interno do servidor",
    detalhe: err.message,
  });
});

// ─────────────────────────────────────────────
// 8. Inicia o servidor
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🏋️  GymTrack API rodando em http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
});

export default app;