// src/services/ApiService.js
// Único lugar que conversa com a API REST (servidor MockAPI) pela internet.
const BASE_URL = 'https://6b08bd566a4ecd58b006a3fd.mockapi.io';

async function pedir(caminho, opcoes) {
  const resposta = await fetch(`${BASE_URL}${caminho}`, opcoes);
  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao falar com o servidor`);
  }
  return resposta.json();
}

// GET: lista todas as posições do servidor (o "R" do CRUD)
export function listarPosicoes() {
  return pedir('/posicoes');
}

// As três funções abaixo vamos usar no próximo passo:

// POST: cria uma posição no servidor (o "C")
export function criarPosicao(dados) {
  return pedir('/posicoes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
}

// PUT: atualiza uma posição existente (o "U")
export function atualizarPosicao(id, dados) {
  return pedir(`/posicoes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
}

// DELETE: apaga uma posição do servidor (o "D")
export function removerPosicao(id) {
  return pedir(`/posicoes/${id}`, { method: 'DELETE' });
}