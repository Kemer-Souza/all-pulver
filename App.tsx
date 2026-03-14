import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Routes from './src/routes/Navigation'
import { LogBox } from 'react-native';
import { NativeBaseProvider } from 'native-base';
import {useFonts, Kanit_700Bold, Kanit_400Regular} from '@expo-google-fonts/kanit'

 

//Importando Tabelas do Banco Local


console.warn = ()=>{}


export default function App() {
  const [fontsLoaded] = useFonts({
    Kanit_700Bold,
    Kanit_400Regular
  })

  




  return (
  <NativeBaseProvider>
    {fontsLoaded ?

    <Routes/>:<View></View>}
  </NativeBaseProvider>
      
    
 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
