import React from 'react';
import { StyleSheet, View } from 'react-native';
import Home from '../Views/home'
import Calda from  '../Views/calda'
import Pulver from '../Views/Pulverizaçoes'
import Fazenda from '../Views/ViewsPulverizaçoes/Fazenda'
import Talhao from '../Views/ViewsPulverizaçoes/Talhao'
import {createNativeStackNavigator} from '@react-navigation/native-stack'




const Stack = createNativeStackNavigator()

export default function routes() {
  return (
    <Stack.Navigator initialRouteName='Home' screenOptions={{ headerShown: false,  statusBarTranslucent:false}}>
        <Stack.Screen name="Home" component={Home}/>
        <Stack.Screen name="Calda" component={Calda}/>
        <Stack.Screen name="Pulver" component={Pulver}/>
        <Stack.Screen name="Fazenda" component={Fazenda}/>
        <Stack.Screen name="Talhao" component={Talhao}/>
    </Stack.Navigator>
  );
}
