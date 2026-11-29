// src/controllers/PerfilController.js
// Controller do perfil: intermediário entre a tela e o AsyncStorage.
import * as preferencias from '../services/PreferenciasService';

export const FAIXAS = ['Branca', 'Azul', 'Roxa', 'Marrom', 'Preta'];

export function carregarPerfil() {
  return preferencias.lerPerfil();
}

export function salvarPerfil({ nome, faixa }) {
  return preferencias.salvarPerfil({ nome: nome.trim(), faixa });
}