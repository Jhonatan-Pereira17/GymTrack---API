// frontend/api/client.js
// Responsabilidade: comunicação com a API REST

const BASE_URL = "http://localhost:3000/api";

async function request(method, path, body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) throw new Error(data.erro || "Erro na requisição");
  return data;
}

export const api = {
  // Usuários
  listarUsuarios:      ()       => request("GET",    "/usuarios"),
  criarUsuario:        (dados)  => request("POST",   "/usuarios", dados),
  removerUsuario:      (id)     => request("DELETE", `/usuarios/${id}`),

  // Exercícios
  listarExercicios:    ()       => request("GET",    "/exercicios"),
  criarExercicio:      (dados)  => request("POST",   "/exercicios", dados),
  removerExercicio:    (id)     => request("DELETE", `/exercicios/${id}`),

  // Treinos
  listarTreinos:       (usuarioId) => request("GET", `/treinos?usuarioId=${usuarioId}`),
  criarTreino:         (dados)  => request("POST",   "/treinos", dados),
  removerTreino:       (id)     => request("DELETE", `/treinos/${id}`),

  // Itens do treino
  listarItensTreino:   (treinoId) => request("GET",  `/itens-treino/treino/${treinoId}`),
  adicionarItem:       (dados)  => request("POST",   "/itens-treino", dados),
  removerItem:         (id)     => request("DELETE", `/itens-treino/${id}`),

  // Histórico
  listarHistorico:     (usuarioId) => request("GET", `/historico?usuarioId=${usuarioId}`),
  registrarHistorico:  (dados)  => request("POST",   "/historico", dados),
};