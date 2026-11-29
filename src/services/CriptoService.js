// src/services/CriptoService.js
// Criptografia AES das notas pessoais. A chave fica no Keychain do aparelho.
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';
import CryptoJS from 'crypto-js';

const NOME_CHAVE = 'caderno_chave_notas';
let chaveEmMemoria = null;

function paraHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Lê a chave guardada no Keychain. Se ainda não existe, cria uma aleatória.
async function obterChave() {
  if (chaveEmMemoria) return chaveEmMemoria;
  let hex = await SecureStore.getItemAsync(NOME_CHAVE);
  if (!hex) {
    hex = paraHex(Crypto.getRandomBytes(32)); // 256 bits
    await SecureStore.setItemAsync(NOME_CHAVE, hex);
  }
  chaveEmMemoria = CryptoJS.enc.Hex.parse(hex);
  return chaveEmMemoria;
}

// Texto normal -> texto embaralhado ("IV:conteúdo")
export async function criptografar(texto) {
  if (!texto) return '';
  const chave = await obterChave();
  const ivHex = paraHex(Crypto.getRandomBytes(16)); // IV novo a cada nota
  const iv = CryptoJS.enc.Hex.parse(ivHex);
  const cifrado = CryptoJS.AES.encrypt(texto, chave, { iv });
  return `${ivHex}:${cifrado.toString()}`;
}

// Texto embaralhado -> texto normal
export async function descriptografar(valor) {
  if (!valor) return '';
  try {
    const [ivHex, cifrado] = valor.split(':');
    const chave = await obterChave();
    const iv = CryptoJS.enc.Hex.parse(ivHex);
    const bytes = CryptoJS.AES.decrypt(cifrado, chave, { iv });
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (e) {
    return '';
  }
}