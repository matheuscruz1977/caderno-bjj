// src/navigation/TabNavigator.js
// Define as 4 abas fixas na parte de baixo do app.
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PosicoesScreen from '../views/PosicoesScreen';
import RevisarScreen from '../views/RevisarScreen';
import CatalogoScreen from '../views/CatalogoScreen';
import PerfilScreen from '../views/PerfilScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Posicoes"
        component={PosicoesScreen}
        options={{ title: 'Posições' }}
      />
      <Tab.Screen name="Revisar" component={RevisarScreen} />
      <Tab.Screen
        name="Catalogo"
        component={CatalogoScreen}
        options={{ title: 'Catálogo' }}
      />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}