// src/controllers/PosicaoController.js
// Controller: recebe pedidos da tela, usa o repository e criptografa as notas.
import { criarPosicao } from '../models/Posicao';
import * as repo from '../database/PosicaoRepository';
import { criptografar, descriptografar } from '../services/CriptoService';

export async function carregarPosicoes() {
  const lista = await repo.listar();
  // Descriptografa as notas para exibir. Guarda o valor do banco para mostrar na defesa.
  return Promise.all(
    lista.map(async (p) => ({
      ...p,
      notasCriptografadas: p.notas,
      notas: await descriptografar(p.notas),
    }))
  );
}

export async function adicionarPosicao(dados) {
  const posicao = criarPosicao(dados);
  // As notas são criptografadas ANTES de ir para o banco
  posicao.notas = await criptografar(posicao.notas);
  return repo.inserir(posicao);
}

export function excluirPosicao(id) {
  return repo.excluir(id);
}