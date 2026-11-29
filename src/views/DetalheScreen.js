// src/views/DetalheScreen.js
// View: mostra os dados de UMA posição, com as notas descriptografadas.
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { excluirPosicao } from '../controllers/PosicaoController';

export default function DetalheScreen({ route, navigation }) {
  const { posicao } = route.params;

  function confirmarExclusao() {
    Alert.alert('Excluir posição', `Quer mesmo excluir "${posicao.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await excluirPosicao(posicao.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{posicao.nome}</Text>
      <Text style={styles.categoria}>{posicao.categoria}</Text>
      <Text style={styles.descricao}>{posicao.descricao}</Text>
      <Text style={styles.nivel}>Nível de domínio: {posicao.nivel}/5</Text>
      <Text style={styles.revisao}>
        Próxima revisão: {posicao.proximaRevisao || 'ainda não revisada'}
      </Text>

      {posicao.notas ? (
        <View style={styles.blocoNotas}>
          <Text style={styles.tituloNotas}>Minhas notas (criptografadas)</Text>
          <Text style={styles.textoNotas}>{posicao.notas}</Text>
          <Text style={styles.bancoTexto} numberOfLines={2}>
            No banco: {posicao.notasCriptografadas}
          </Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.botaoExcluir} onPress={confirmarExclusao}>
        <Text style={styles.botaoTexto}>Excluir posição</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  nome: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  categoria: { fontSize: 16, color: '#666', marginBottom: 16 },
  descricao: { fontSize: 16, marginBottom: 16 },
  nivel: { fontSize: 16, fontWeight: '600' },
  revisao: { fontSize: 16, color: '#666', marginTop: 6 },
  blocoNotas: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 14,
    marginTop: 20,
  },
  tituloNotas: { fontSize: 14, fontWeight: 'bold', marginBottom: 6 },
  textoNotas: { fontSize: 16 },
  bancoTexto: { fontSize: 11, color: '#888', marginTop: 10 },
  botaoExcluir: {
    backgroundColor: '#c62828',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 32,
  },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});