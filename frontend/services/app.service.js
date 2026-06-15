// frontend/services/app.service.js
// Responsabilidade: orquestrar ações do usuário

import { api }   from "../api/client.js";
import { ui }    from "../ui/components.js";
import { store } from "../state/store.js";

// ── Usuários ─────────────────────────────────────────

export async function carregarUsuarios() {
  store.usuarios = await api.listarUsuarios();
  ui.renderizarUsuarios(store.usuarios);
}

export async function criarUsuario(event) {
  event.preventDefault();
  const nome  = document.getElementById("input-nome-usuario").value.trim();
  const email = document.getElementById("input-email-usuario").value.trim();
  try {
    await api.criarUsuario({ nome, email });
    ui.mostrarAlerta("Usuário criado com sucesso!");
    document.getElementById("form-usuario").reset();
    await carregarUsuarios();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

export async function removerUsuario(id) {
  if (!confirm("Remover este usuário?")) return;
  try {
    await api.removerUsuario(id);
    ui.mostrarAlerta("Usuário removido.");
    if (store.usuarioSelecionado === id) selecionarUsuario(null, null);
    await carregarUsuarios();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

export function selecionarUsuario(id, nome) {
  store.usuarioSelecionado = id;
  const badge = document.getElementById("usuario-selecionado");
  badge.textContent = nome ? `👤 ${nome}` : "Nenhum usuário selecionado";
  badge.className = nome ? "badge bg-success fs-6" : "badge bg-secondary fs-6";
  if (id) {
    carregarTreinos();
    carregarHistorico();
  }
}

// ── Exercícios ───────────────────────────────────────

export async function carregarExercicios() {
  store.exercicios = await api.listarExercicios();
  ui.renderizarExercicios(store.exercicios);
  ui.popularSelectExercicios(store.exercicios);
}

export async function criarExercicio(event) {
  event.preventDefault();
  const nome          = document.getElementById("input-nome-exercicio").value.trim();
  const grupoMuscular = document.getElementById("input-grupo").value;
  const descricao     = document.getElementById("input-descricao").value.trim();
  try {
    await api.criarExercicio({ nome, grupoMuscular, descricao });
    ui.mostrarAlerta("Exercício criado com sucesso!");
    document.getElementById("form-exercicio").reset();
    await carregarExercicios();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

export async function removerExercicio(id) {
  if (!confirm("Remover este exercício?")) return;
  try {
    await api.removerExercicio(id);
    ui.mostrarAlerta("Exercício removido.");
    await carregarExercicios();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

// ── Treinos ──────────────────────────────────────────

export async function carregarTreinos() {
  if (!store.usuarioSelecionado) return;
  store.treinos = await api.listarTreinos(store.usuarioSelecionado);
  ui.renderizarTreinos(store.treinos);
}

export async function criarTreino(event) {
  event.preventDefault();
  if (!store.usuarioSelecionado) {
    ui.mostrarAlerta("Selecione um usuário primeiro.", "warning");
    return;
  }
  const nome      = document.getElementById("input-nome-treino").value.trim();
  const descricao = document.getElementById("input-descricao-treino").value.trim();
  try {
    await api.criarTreino({ usuarioId: store.usuarioSelecionado, nome, descricao });
    ui.mostrarAlerta("Treino criado com sucesso!");
    document.getElementById("form-treino").reset();
    await carregarTreinos();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

export async function removerTreino(id) {
  if (!confirm("Remover este treino?")) return;
  try {
    await api.removerTreino(id);
    ui.mostrarAlerta("Treino removido.");
    await carregarTreinos();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

// ── Itens do Treino ──────────────────────────────────

export async function verItensTreino(treinoId, nomeTreino) {
  store.treinoSelecionado = treinoId;
  document.getElementById("treino-id-hidden").value = treinoId;
  const itens = await api.listarItensTreino(treinoId);
  ui.renderizarItensTreino(itens, nomeTreino);

  // Abre o modal
  const modal = new bootstrap.Modal(document.getElementById("modal-itens"));
  modal.show();
}

export async function adicionarItem(event) {
  event.preventDefault();
  const treinoId    = Number(document.getElementById("treino-id-hidden").value);
  const exercicioId = Number(document.getElementById("select-exercicio").value);
  const series      = Number(document.getElementById("input-series").value);
  const repeticoes  = Number(document.getElementById("input-repeticoes").value);
  const cargaKg     = Number(document.getElementById("input-carga").value) || null;

  try {
    await api.adicionarItem({ treinoId, exercicioId, series, repeticoes, cargaKg });
    ui.mostrarAlerta("Exercício adicionado ao treino!");
    document.getElementById("form-item").reset();
    document.getElementById("treino-id-hidden").value = treinoId;
    const itens = await api.listarItensTreino(treinoId);
    ui.renderizarItensTreino(itens, document.getElementById("titulo-itens").textContent.replace("Exercícios — ", ""));
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

export async function removerItem(id) {
  if (!confirm("Remover este exercício do treino?")) return;
  try {
    await api.removerItem(id);
    ui.mostrarAlerta("Item removido.");
    const treinoId = store.treinoSelecionado;
    const itens = await api.listarItensTreino(treinoId);
    ui.renderizarItensTreino(itens, document.getElementById("titulo-itens").textContent.replace("Exercícios — ", ""));
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}

// ── Histórico ────────────────────────────────────────

export async function carregarHistorico() {
  if (!store.usuarioSelecionado) return;
  store.historico = await api.listarHistorico(store.usuarioSelecionado);
  ui.renderizarHistorico(store.historico);
}

export async function registrarTreino(treinoId) {
  if (!store.usuarioSelecionado) {
    ui.mostrarAlerta("Selecione um usuário primeiro.", "warning");
    return;
  }
  const observacoes = prompt("Observações do treino (opcional):") || null;
  try {
    await api.registrarHistorico({
      usuarioId: store.usuarioSelecionado,
      treinoId,
      observacoes,
    });
    ui.mostrarAlerta("Treino registrado no histórico!");
    await carregarHistorico();
  } catch (e) {
    ui.mostrarAlerta(e.message, "danger");
  }
}