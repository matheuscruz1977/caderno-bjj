// src/services/PreferenciasService.js
// Único lugar que conversa com o AsyncStorage (dados simples do usuário).
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_PERFIL = '@caderno:perfil';

const PERFIL_PADRAO = { nome: '', faixa: 'Branca', peso: null, idade: null };

export async function salvarPerfil(perfil) {
  // O AsyncStorage só guarda texto, então convertemos o objeto para JSON
  await AsyncStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
}

export async function lerPerfil() {
  const texto = await AsyncStorage.getItem(CHAVE_PERFIL);
  // Mistura com o padrão, para perfis antigos (sem peso e idade) continuarem funcionando
  return texto ? { ...PERFIL_PADRAO, ...JSON.parse(texto) } : PERFIL_PADRAO;
}