// src/controllers/CatalogoController.js
// Controller do catálogo: liga a API REST ao banco local.
import { CATEGORIAS } from '../models/Posicao';
import * as api from '../services/ApiService';
import { adicionarPosicao } from './PosicaoController';

// R (GET): lista as posições do servidor
export function carregarCatalogo() {
  return api.listarPosicoes();
}

// C (POST): publica uma posição nova no servidor
export function publicarNoCatalogo({ nome, categoria, descricao }) {
  return api.criarPosicao({
    nome: nome.trim(),
    categoria,
    descricao: descricao.trim(),
  });
}

// U (PUT): edita uma posição que já está no servidor
export function editarNoCatalogo(id, { nome, categoria, descricao }) {
  return api.atualizarPosicao(id, {
    nome: nome.trim(),
    categoria,
    descricao: descricao.trim(),
  });
}

// D (DELETE): apaga uma posição do servidor
export function excluirDoCatalogo(id) {
  return api.removerPosicao(id);
}

// Copia um item do catálogo (servidor) para o caderno (SQLite)
export function salvarNoCaderno(item) {
  return adicionarPosicao({
    nome: item.nome,
    categoria: item.categoria || CATEGORIAS[0],
    descricao: item.descricao || '',
    nivel: 0,
  });
}