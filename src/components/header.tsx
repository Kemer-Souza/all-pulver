import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "native-base";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const navigation = useNavigation();
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => { navigation.goBack() }}
      >
        <Ionicons name='arrow-back' size={20} color={'#fff'} />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: Platform.OS === 'ios' ? 45 : 0,
    backgroundColor: '#20B441',
  },
  backButton: {
    marginLeft: 20,
    position: 'absolute',
    left: 2
  },
  title: {
    fontWeight: 'bold',
    color: '#fff'
  },
});
