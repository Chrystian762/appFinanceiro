import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './views/Home';
import Valores from './views/Valores';
import Pacotes from './views/Pacotes';
import Investimento from './views/Investimento';
import Financiamento from './views/Financiamento'

const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    Valores:Valores,
    Pacotes:Pacotes,
    Financiamento:Financiamento,
    Investimento:Investimento,

  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}