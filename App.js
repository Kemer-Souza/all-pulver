import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Initi from './src/Views/home'
import Routes from './src/routes/Navigation'
import { NativeBaseProvider } from 'native-base';



export default function App() {
  return (
  <NativeBaseProvider>
    <Routes/>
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
