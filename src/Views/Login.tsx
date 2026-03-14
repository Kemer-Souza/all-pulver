import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LogoPulver from '../../assets/logo-pulver.svg';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.container2}>
        <LogoPulver style={{ width: 50, height: 50 }} />
        <Text
          onPress={() => navigation.navigate('Pulver' as never)}
          style={{ fontFamily: 'Kanit_700Bold', fontSize: 30 }}
        >
          All Pulver
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 30 }}>
          <View style={styles.iconContainer}>
            <Ionicons name='person-circle' color='#A29F9F' size={24} />
          </View>
          <TextInput style={styles.input} placeholder='Usuario' />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <View style={styles.iconContainer}>
            <Ionicons name='lock-closed-sharp' color='#A29F9F' size={24} />
          </View>
          <TextInput style={styles.input} placeholder='Senha' secureTextEntry />
        </View>
        <Text style={styles.helperText}>
          Caso não tenha conta, entre em contato com o administrador
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home' as never)}
          style={styles.loginButton}
        >
          <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconContainer: {
    backgroundColor: '#F5F5F5',
    height: 60,
    justifyContent: 'center',
    paddingLeft: 18,
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7
  },
  input: {
    fontFamily: 'Kanit_400Regular',
    backgroundColor: '#F5F5F5',
    width: 250,
    height: 60,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
    paddingHorizontal: 20,
    textAlign: 'left'
  },
  helperText: {
    color: '#A29F9F',
    fontFamily: 'Kanit_400Regular',
    fontSize: 12,
    width: 220,
    textAlign: 'center',
    marginTop: 10
  },
  loginButton: {
    width: 264,
    height: 60,
    borderRadius: 7,
    justifyContent: 'center',
    marginTop: 15,
    alignItems: 'center',
    backgroundColor: '#20B441'
  },
  loginButtonText: {
    color: '#fff',
    fontFamily: 'Kanit_400Regular',
    fontSize: 20
  }
});
