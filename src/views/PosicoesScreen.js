// src/views/PosicoesScreen.js
// View: lista de posições vindas do banco, com botão para cadastrar.
import { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { carregarPosicoes } from '../controllers/PosicaoController';

export default function PosicoesScreen({ navigation }) {
  const [posicoes, setPosicoes] = useState([]);
  const [carregado, setCarregado] = useState(false);

  // Recarrega a lista do banco toda vez que a tela fica visível
  useFocusEffect(
    useCallback(() => {
      carregarPosicoes().then((lista) => {
        setPosicoes(lista);
        setCarregado(true);
      });
    }, [])
  );

  return (
    <View style={styles.tela}>
      <FlatList
        data={posicoes}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          carregado ? (
            <View style={styles.vazio}>
              <Text style={styles.vazioTitulo}>Nenhuma posição ainda</Text>
              <Text style={styles.vazioTexto}>
                Toque no "+" para cadastrar uma posição, ou vá na aba Catálogo
                e salve uma no seu caderno.
              </Text>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cartao}
            onPress={() => navigation.navigate('Detalhe', { posicao: item })}
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.info}>
              {item.categoria} · Nível {item.nivel}/5
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.botaoMais}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.botaoMaisTexto}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 16, paddingBottom: 90 },
  vazio: { alignItems: 'center', marginTop: 60, paddingHorizontal: 20 },
  vazioTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  vazioTexto: { fontSize: 16, color: '#666', textAlign: 'center' },
  cartao: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  nome: { fontSize: 18, fontWeight: 'bold' },
  info: { fontSize: 14, color: '#666', marginTop: 4 },
  botaoMais: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoMaisTexto: { color: '#fff', fontSize: 30, marginTop: -2 },
});