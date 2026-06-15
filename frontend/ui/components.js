// frontend/ui/components.js
// Responsabilidade: renderizar elementos na tela

export const ui = {

  // ── Alertas ──────────────────────────────────
  mostrarAlerta(mensagem, tipo = "success") {
    const container = document.getElementById("alertas");
    const id = `alerta-${Date.now()}`;
    container.innerHTML += `
      <div id="${id}" class="alert alert-${tipo} alert-dismissible fade show" role="alert">
        ${mensagem}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;
    setTimeout(() => document.getElementById(id)?.remove(), 3000);
  },

  // ── Usuários ─────────────────────────────────
  renderizarUsuarios(usuarios) {
    const lista = document.getElementById("lista-usuarios");
    if (!usuarios.length) {
      lista.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Nenhum usuário cadastrado</td></tr>`;
      return;
    }
    lista.innerHTML = usuarios.map(u => `
      <tr>
        <td>${u.id}</td>
        <td>${u.nome}</td>
        <td>${u.email}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary me-1"
            onclick="selecionarUsuario(${u.id}, '${u.nome}')">
            <i class="bi bi-person-check"></i> Selecionar
          </button>
          <button class="btn btn-sm btn-outline-danger"
            onclick="removerUsuario(${u.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`).join("");
  },

  // ── Exercícios ───────────────────────────────
  renderizarExercicios(exercicios) {
    const lista = document.getElementById("lista-exercicios");
    if (!exercicios.length) {
      lista.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Nenhum exercício cadastrado</td></tr>`;
      return;
    }
    lista.innerHTML = exercicios.map(e => `
      <tr>
        <td>${e.id}</td>
        <td>${e.nome}</td>
        <td><span class="badge bg-primary">${e.grupoMuscular}</span></td>
        <td>
          <button class="btn btn-sm btn-outline-danger"
            onclick="removerExercicio(${e.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`).join("");
  },

  // ── Treinos ──────────────────────────────────
  renderizarTreinos(treinos) {
    const lista = document.getElementById("lista-treinos");
    if (!treinos.length) {
      lista.innerHTML = `<tr><td colspan="3" class="text-center text-muted">Nenhum treino encontrado</td></tr>`;
      return;
    }
    lista.innerHTML = treinos.map(t => `
      <tr>
        <td>${t.id}</td>
        <td>${t.nome}</td>
        <td>
          <button class="btn btn-sm btn-outline-success me-1"
            onclick="verItensTreino(${t.id}, '${t.nome}')">
            <i class="bi bi-list-ul"></i> Ver
          </button>
          <button class="btn btn-sm btn-outline-warning me-1"
            onclick="registrarTreino(${t.id})">
            <i class="bi bi-check-circle"></i> Registrar
          </button>
          <button class="btn btn-sm btn-outline-danger"
            onclick="removerTreino(${t.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`).join("");
  },

  // ── Itens do Treino ──────────────────────────
  renderizarItensTreino(itens, nomeTreino) {
    document.getElementById("titulo-itens").textContent = `Exercícios — ${nomeTreino}`;
    const lista = document.getElementById("lista-itens-treino");
    if (!itens.length) {
      lista.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Nenhum exercício neste treino</td></tr>`;
      return;
    }
    lista.innerHTML = itens.map(i => `
      <tr>
        <td>${i.nomeExercicio}</td>
        <td><span class="badge bg-primary">${i.grupoMuscular}</span></td>
        <td>${i.series}</td>
        <td>${i.repeticoes}</td>
        <td>${i.cargaKg ? i.cargaKg + " kg" : "—"}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger"
            onclick="removerItem(${i.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`).join("");
  },

  // ── Histórico ────────────────────────────────
  renderizarHistorico(historico) {
    const lista = document.getElementById("lista-historico");
    if (!historico.length) {
      lista.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Nenhum treino registrado</td></tr>`;
      return;
    }
    lista.innerHTML = historico.map(h => `
      <tr>
        <td>${new Date(h.dataExecucao).toLocaleString("pt-BR")}</td>
        <td>${h.nomeTreino}</td>
        <td>${h.nomeUsuario}</td>
        <td>${h.observacoes || "—"}</td>
      </tr>`).join("");
  },

  // ── Selects ──────────────────────────────────
  popularSelectExercicios(exercicios) {
    const select = document.getElementById("select-exercicio");
    select.innerHTML = `<option value="">Selecione um exercício</option>` +
      exercicios.map(e => `<option value="${e.id}">${e.nome} (${e.grupoMuscular})</option>`).join("");
  },
};