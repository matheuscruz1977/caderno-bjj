// src/views/RevisarScreen.js
// View: modo "cartão de estudo" para revisar posições uma por vez.
import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  posicoesParaRevisar,
  registrarRevisao,
} from '../controllers/RevisaoController';

export default function RevisarScreen() {
  const [fila, setFila] = useState([]);
  const [indice, setIndice] = useState(0);
  const [mostrando, setMostrando] = useState(false);
  const [carregado, setCarregado] = useState(false);

  // Toda vez que a aba fica visível, monta a fila de revisão do dia
  useFocusEffect(
    useCallback(() => {
      posicoesParaRevisar().then((lista) => {
        setFila(lista);
        setIndice(0);
        setMostrando(false);
        setCarregado(true);
      });
    }, [])
  );

  async function responder(acertou) {
    await registrarRevisao(fila[indice], acertou);
    setMostrando(false);
    setIndice(indice + 1);
  }

  if (!carregado) return null;

  const atual = fila[indice];

  // Fila vazia ou terminada
  if (!atual) {
    return (
      <View style={styles.centro}>
        <Text style={styles.titulo}>
          {fila.length === 0 ? 'Nada para revisar hoje' : 'Revisão concluída!'}
        </Text>
        <Text style={styles.sub}>Volte amanhã para revisar mais.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.progresso}>
        Posição {indice + 1} de {fila.length}
      </Text>

      <View style={styles.cartao}>
        <Text style={styles.nome}>{atual.nome}</Text>
        <Text style={styles.categoria}>
          {atual.categoria} · Nível {atual.nivel}/5
        </Text>

        {mostrando ? (
          <Text style={styles.descricao}>
            {atual.descricao || 'Sem descrição cadastrada.'}
          </Text>
        ) : (
          <Text style={styles.dica}>
            Tente lembrar o passo a passo antes de ver a resposta.
          </Text>
        )}
      </View>

      {mostrando ? (
        <View style={styles.linhaBotoes}>
          <TouchableOpacity
            style={[styles.botao, styles.errei]}
            onPress={() => responder(false)}
          >
            <Text style={styles.botaoTexto}>Errei</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botao, styles.acertei]}
            onPress={() => responder(true)}
          >
            <Text style={styles.botaoTexto}>Acertei</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.botao, styles.mostrar]}
          onPress={() => setMostrando(true)}
        >
          <Text style={styles.botaoTexto}>Mostrar resposta</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  sub: { fontSize: 16, color: '#666' },
  progresso: { fontSize: 14, color: '#666', marginBottom: 12 },
  cartao: {
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    padding: 20,
    minHeight: 220,
    marginBottom: 20,
  },
  nome: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  categoria: { fontSize: 14, color: '#666', marginBottom: 20 },
  descricao: { fontSize: 18 },
  dica: { fontSize: 16, color: '#666', fontStyle: 'italic' },
  linhaBotoes: { flexDirection: 'row', gap: 12 },
  botao: { padding: 16, borderRadius: 10, alignItems: 'center', flex: 1 },
  mostrar: { backgroundColor: '#222' },
  errei: { backgroundColor: '#c62828' },
  acertei: { backgroundColor: '#2e7d32' },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});