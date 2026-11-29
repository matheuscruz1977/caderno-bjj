// src/models/Posicao.js
// Model: define o formato de uma posição de jiu-jitsu.

// Categorias que o usuário pode escolher ao cadastrar uma posição
export const CATEGORIAS = [
  'Guarda',
  'Passagem',
  'Raspagem',
  'Finalização',
  'Queda',
  'Montada',
];

// Nível de domínio vai de 0 (não sei) até 5 (dominada).
// É a base da revisão espaçada: quanto menor o nível, mais cedo revisa.
export const NIVEL_MAXIMO = 5;

// Função que cria um objeto "Posição" com todos os campos padronizados
export function criarPosicao({
  id = null,
  nome,
  categoria,
  descricao = '',
  nivel = 0,
  proximaRevisao = null,
  notas = '',
}) {
  return { id, nome, categoria, descricao, nivel, proximaRevisao, notas };
}