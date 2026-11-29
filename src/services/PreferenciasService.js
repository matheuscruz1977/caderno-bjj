// src/services/PreferenciasService.js
// Único lugar que conversa com o AsyncStorage (dados simples do usuário).
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_PERFIL = '@caderno:perfil';

export async function salvarPerfil(perfil) {
  // O AsyncStorage só guarda texto, então convertemos o objeto para JSON
  await AsyncStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
}

export async function lerPerfil() {
  const texto = await AsyncStorage.getItem(CHAVE_PERFIL);
  // Se ainda não existe nada salvo, devolve um perfil padrão
  return texto ? JSON.parse(texto) : { nome: '', faixa: 'Branca' };
}