// src/database/db.js
// Abre o banco SQLite e cria a tabela de posições.
import * as SQLite from 'expo-sqlite';

let dbPromise = null;

export function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('caderno.db');
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS posicoes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome TEXT NOT NULL,
          categoria TEXT NOT NULL,
          descricao TEXT,
          nivel INTEGER DEFAULT 0,
          proximaRevisao TEXT,
          notas TEXT
        );
      `);
      return db;
    })();
  }
  return dbPromise;
}