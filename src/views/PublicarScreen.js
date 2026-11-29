// src/views/PublicarScreen.js
// View: formulário para publicar (POST) ou editar (PUT) uma posição no servidor.
import { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { CATEGORIAS } from '../models/Posicao';
import {
  publicarNoCatalogo,
  editarNoCatalogo,
} from '../controllers/CatalogoController';

export default function PublicarScreen({ route, navigation }) {
  // Se veio um "item" da tela anterior, estamos EDITANDO. Senão, publicando.
  const item = route.params?.item;

  const [nome, setNome] = useState(item?.nome ?? '');
  const [categoria, setCategoria] = useState(item?.categoria ?? CATEGORIAS[0]);
  const [descricao, setDescricao] = useState(item?.descricao ?? '');
  const [enviando, setEnviando] = useState(false);

  async function salvar() {
    if (nome.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome da posição.');
      return;
    }
    setEnviando(true);
    try {
      const dados = { nome, categoria, descricao };
      if (item) {
        await editarNoCatalogo(item.id, dados);
      } else {
        await publicarNoCatalogo(dados);
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível falar com o servidor.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.rotulo}>Nome</Text>
      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Ex.: Guarda aberta"
      />

      <Text style={styles.rotulo}>Categoria</Text>
      <View style={styles.linha}>
        {CATEGORIAS.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.opcao, categoria === c && styles.opcaoAtiva]}
            onPress={() => setCategoria(c)}
          >
            <Text style={categoria === c && styles.textoAtivo}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.rotulo}>Descrição</Text>
      <TextInput
        style={[styles.campo, styles.campoGrande]}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Passo a passo da posição"
        multiline
      />

      <TouchableOpacity
        style={[styles.botao, enviando && styles.botaoDesligado]}
        onPress={salvar}
        disabled={enviando}
      >
        <Text style={styles.botaoTexto}>
          {enviando ? 'Enviando...' : item ? 'Salvar alterações' : 'Publicar'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  rotulo: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 6 },
  campo: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  campoGrande: { minHeight: 110, textAlignVertical: 'top' },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcao: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  opcaoAtiva: { backgroundColor: '#222', borderColor: '#222' },
  textoAtivo: { color: '#fff' },
  botao: {
    backgroundColor: '#222',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 28,
  },
  botaoDesligado: { backgroundColor: '#888' },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});