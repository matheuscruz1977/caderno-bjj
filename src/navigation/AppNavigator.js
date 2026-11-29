// src/navigation/AppNavigator.js
// Stack: telas empilhadas. A base é o grupo de abas; as outras abrem por cima.
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import DetalheScreen from '../views/DetalheScreen';
import CadastroScreen from '../views/CadastroScreen';
import PublicarScreen from '../views/PublicarScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Abas"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detalhe"
        component={DetalheScreen}
        options={{ title: 'Detalhe da posição' }}
      />
      <Stack.Screen
        name="Cadastro"
        component={CadastroScreen}
        options={{ title: 'Nova posição' }}
      />
      <Stack.Screen
        name="Publicar"
        component={PublicarScreen}
        options={({ route }) => ({
          title: route.params?.item ? 'Editar posição' : 'Publicar posição',
        })}
      />
    </Stack.Navigator>
  );
}