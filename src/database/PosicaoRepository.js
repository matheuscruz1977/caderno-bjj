// src/database/PosicaoRepository.js
// Único lugar que "conversa" com o SQLite.
import { getDb } from './db';

export async function listar() {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM posicoes ORDER BY id DESC');
}

export async function inserir(p) {
  const db = await getDb();
  const resultado = await db.runAsync(
    `INSERT INTO posicoes (nome, categoria, descricao, nivel, proximaRevisao, notas)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [p.nome, p.categoria, p.descricao, p.nivel, p.proximaRevisao, p.notas]
  );
  return resultado.lastInsertRowId;
}

export async function atualizar(p) {
  const db = await getDb();
  await db.runAsync(
    `UPDATE posicoes
     SET nome = ?, categoria = ?, descricao = ?, nivel = ?, proximaRevisao = ?, notas = ?
     WHERE id = ?`,
    [p.nome, p.categoria, p.descricao, p.nivel, p.proximaRevisao, p.notas, p.id]
  );
}

export async function excluir(id) {
  const db = await getDb();
  await db.runAsync('DELETE FROM posicoes WHERE id = ?', [id]);
}