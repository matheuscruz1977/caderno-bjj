// src/controllers/PerfilController.js
// Controller do perfil: valida os dados e usa o AsyncStorage.
import * as preferencias from '../services/PreferenciasService';

export const FAIXAS = ['Branca', 'Azul', 'Roxa', 'Marrom', 'Preta'];

// Converte o texto digitado em número (aceita vírgula). Vazio vira null.
function paraNumero(texto) {
  const limpo = String(texto ?? '').trim().replace(',', '.');
  return limpo === '' ? null : Number(limpo);
}

// Devolve uma mensagem de erro, ou null se estiver tudo certo
export function validarPerfil({ peso, idade }) {
  const p = paraNumero(peso);
  const i = paraNumero(idade);
  if (p !== null && (Number.isNaN(p) || p < 20 || p > 300)) {
    return 'Digite um peso válido em kg (entre 20 e 300).';
  }
  if (i !== null && (!Number.isInteger(i) || i < 1 || i > 120)) {
    return 'Digite uma idade válida (número inteiro entre 1 e 120).';
  }
  return null;
}

export function carregarPerfil() {
  return preferencias.lerPerfil();
}

export function salvarPerfil({ nome, faixa, peso, idade }) {
  return preferencias.salvarPerfil({
    nome: nome.trim(),
    faixa,
    peso: paraNumero(peso),
    idade: paraNumero(idade),
  });
}