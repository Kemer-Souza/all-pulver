import React from 'react';
import { View } from 'react-native';
import {NavigationContainer} from '@react-navigation/native'
import Stack from '../routes/mainStack'


export default function routes() {

  return (
    <NavigationContainer>
        <Stack/>
    </NavigationContainer>
  );
}