import React from 'react';
import Home from '../Views/Home';
import Login from '../Views/Login';
import Calda from '../Views/Calda';
import Pulver from '../Views/Pulverizaçoes';
import Fazenda from '../Views/ViewsPulverizaçoes/Fazenda';
import Talhao from '../Views/ViewsPulverizaçoes/Talhao';
import { createStackNavigator } from '@react-navigation/stack';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Calda: undefined;
  Pulver: undefined;
  Fazenda: undefined;
  Talhao: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false, statusBarTranslucent: false }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Calda" component={Calda} />
      <Stack.Screen name="Pulver" component={Pulver} />
      <Stack.Screen name="Fazenda" component={Fazenda} />
      <Stack.Screen name="Talhao" component={Talhao} />
    </Stack.Navigator>
  );
}
