// src/controllers/RevisaoController.js
// Controller da revisão espaçada: decide o que revisar e quando revisar de novo.
import { NIVEL_MAXIMO } from '../models/Posicao';
import * as repo from '../database/PosicaoRepository';

// Dias até a próxima revisão, de acordo com o nível (0 a 5)
const INTERVALOS_DIAS = [1, 1, 3, 7, 14, 30];

// Devolve a data (hoje + N dias) no formato AAAA-MM-DD
function dataISO(diasAFrente = 0) {
  const d = new Date();
  d.setDate(d.getDate() + diasAFrente);
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// Posições que precisam de revisão hoje (as de menor nível vêm primeiro)
export async function posicoesParaRevisar() {
  const todas = await repo.listar();
  const hoje = dataISO();
  return todas
    .filter((p) => !p.proximaRevisao || p.proximaRevisao <= hoje)
    .sort((a, b) => a.nivel - b.nivel);
}

// Registra se você acertou ou errou e agenda a próxima revisão
export function registrarRevisao(posicao, acertou) {
  const nivel = acertou ? Math.min(posicao.nivel + 1, NIVEL_MAXIMO) : 0;
  return repo.atualizar({
    ...posicao,
    nivel,
    proximaRevisao: dataISO(INTERVALOS_DIAS[nivel]),
  });
}