// src/views/PerfilScreen.js
// View: nome, faixa, peso e idade, guardados no AsyncStorage.
import { useCallback, useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  FAIXAS,
  carregarPerfil,
  salvarPerfil,
  validarPerfil,
} from '../controllers/PerfilController';

export default function PerfilScreen() {
  const [nome, setNome] = useState('');
  const [faixa, setFaixa] = useState('Branca');
  const [peso, setPeso] = useState('');
  const [idade, setIdade] = useState('');
  const [nomeSalvo, setNomeSalvo] = useState('');

  // Ao abrir a tela, lê o perfil guardado no AsyncStorage
  useFocusEffect(
    useCallback(() => {
      carregarPerfil().then((perfil) => {
        setNome(perfil.nome);
        setNomeSalvo(perfil.nome);
        setFaixa(perfil.faixa);
        setPeso(perfil.peso != null ? String(perfil.peso) : '');
        setIdade(perfil.idade != null ? String(perfil.idade) : '');
      });
    }, [])
  );

  async function salvar() {
    const erro = validarPerfil({ peso, idade });
    if (erro) {
      Alert.alert('Atenção', erro);
      return;
    }
    await salvarPerfil({ nome, faixa, peso, idade });
    setNomeSalvo(nome.trim());
    Alert.alert('Pronto', 'Perfil salvo!');
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>
        {nomeSalvo ? `Olá, ${nomeSalvo}!` : 'Seu perfil'}
      </Text>

      <Text style={styles.rotulo}>Nome</Text>
      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Seu nome"
      />

      <Text style={styles.rotulo}>Faixa</Text>
      <View style={styles.linha}>
        {FAIXAS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.opcao, faixa === f && styles.opcaoAtiva]}
            onPress={() => setFaixa(f)}
          >
            <Text style={faixa === f && styles.textoAtivo}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.rotulo}>Peso (kg)</Text>
      <TextInput
        style={styles.campo}
        value={peso}
        onChangeText={setPeso}
        placeholder="Ex.: 76"
        keyboardType="decimal-pad"
      />

      <Text style={styles.rotulo}>Idade</Text>
      <TextInput
        style={styles.campo}
        value={idade}
        onChangeText={setIdade}
        placeholder="Ex.: 25"
        keyboardType="number-pad"
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTexto}>Salvar perfil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  rotulo: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 6 },
  campo: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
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