import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface FloatingButtonProps {
  onPress: () => void;
}

export default function FloatingButton({ onPress }: FloatingButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.container}
    >
      <Text style={styles.text}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    width: 70,
    backgroundColor: '#00bbff',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 70,
    right: 50,
    position: 'absolute',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  text: {
    fontSize: 25,
    color: "#fff",
    fontWeight: 'bold'
  }
});
