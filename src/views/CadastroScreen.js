// src/views/CadastroScreen.js
// View: formulário para cadastrar uma nova posição.
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { CATEGORIAS, NIVEL_MAXIMO } from '../models/Posicao';
import { adicionarPosicao } from '../controllers/PosicaoController';

const NIVEIS = Array.from({ length: NIVEL_MAXIMO + 1 }, (_, i) => i);

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [descricao, setDescricao] = useState('');
  const [nivel, setNivel] = useState(0);
  const [notas, setNotas] = useState('');

  async function salvar() {
    if (nome.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome da posição.');
      return;
    }
    await adicionarPosicao({
      nome: nome.trim(),
      categoria,
      descricao: descricao.trim(),
      nivel,
      notas: notas.trim(),
    });
    navigation.goBack();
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
        placeholder="Ex.: Armlock da guarda fechada"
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

      <Text style={styles.rotulo}>Nível de domínio (0 a {NIVEL_MAXIMO})</Text>
      <View style={styles.linha}>
        {NIVEIS.map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.opcao, nivel === n && styles.opcaoAtiva]}
            onPress={() => setNivel(n)}
          >
            <Text style={nivel === n && styles.textoAtivo}>{n}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.rotulo}>Notas pessoais (criptografadas)</Text>
      <TextInput
        style={[styles.campo, styles.campoGrande]}
        value={notas}
        onChangeText={setNotas}
        placeholder="Ex.: o que o professor corrigiu no meu treino"
        multiline
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTexto}>Salvar posição</Text>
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
  campoGrande: { minHeight: 90, textAlignVertical: 'top' },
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
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});