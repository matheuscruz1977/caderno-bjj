// src/views/CatalogoScreen.js
// View: catálogo vindo da API REST, com CRUD completo pelo servidor.
import { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  carregarCatalogo,
  salvarNoCaderno,
  excluirDoCatalogo,
} from '../controllers/CatalogoController';

export default function CatalogoScreen({ navigation }) {
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [salvos, setSalvos] = useState([]);

  async function buscar() {
    setErro(null);
    try {
      setItens(await carregarCatalogo());
    } catch (e) {
      setErro('Não foi possível carregar o catálogo. Verifique a internet.');
    } finally {
      setCarregando(false);
    }
  }

  // Recarrega do servidor toda vez que a aba fica visível
  useFocusEffect(
    useCallback(() => {
      buscar();
    }, [])
  );

  async function salvar(item) {
    await salvarNoCaderno(item);
    setSalvos((atual) => [...atual, item.id]);
  }

  function confirmarExclusao(item) {
    Alert.alert('Excluir do servidor', `Apagar "${item.nome}" do catálogo?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirDoCatalogo(item.id);
            setItens((atual) => atual.filter((i) => i.id !== item.id));
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir no servidor.');
          }
        },
      },
    ]);
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" />
        <Text style={styles.sub}>Carregando catálogo...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{erro}</Text>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => {
            setCarregando(true);
            buscar();
          }}
        >
          <Text style={styles.botaoTexto}>Tentar de novo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.tela}>
      <FlatList
        data={itens}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => {
          const jaSalvo = salvos.includes(item.id);
          return (
            <View style={styles.cartao}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.info}>{item.categoria}</Text>
              <Text style={styles.descricao} numberOfLines={4}>
                {item.descricao}
              </Text>

              <TouchableOpacity
                style={[styles.botao, jaSalvo && styles.botaoSalvo]}
                disabled={jaSalvo}
                onPress={() => salvar(item)}
              >
                <Text style={styles.botaoTexto}>
                  {jaSalvo ? 'Salvo ✓' : 'Salvar no caderno'}
                </Text>
              </TouchableOpacity>

              <View style={styles.linhaBotoes}>
                <TouchableOpacity
                  style={[styles.botao, styles.botaoMeio]}
                  onPress={() => navigation.navigate('Publicar', { item })}
                >
                  <Text style={styles.botaoTexto}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.botao, styles.botaoExcluir]}
                  onPress={() => confirmarExclusao(item)}
                >
                  <Text style={styles.botaoTexto}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <TouchableOpacity
        style={styles.botaoMais}
        onPress={() => navigation.navigate('Publicar')}
      >
        <Text style={styles.botaoMaisTexto}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  sub: { marginTop: 12, color: '#666' },
  erro: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  lista: { padding: 16, paddingBottom: 90 },
  cartao: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  nome: { fontSize: 18, fontWeight: 'bold' },
  info: { fontSize: 14, color: '#666', marginTop: 4 },
  descricao: { fontSize: 14, marginTop: 8 },
  botao: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoSalvo: { backgroundColor: '#2e7d32' },
  linhaBotoes: { flexDirection: 'row', gap: 12 },
  botaoMeio: { flex: 1, backgroundColor: '#1565c0' },
  botaoExcluir: { flex: 1, backgroundColor: '#c62828' },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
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