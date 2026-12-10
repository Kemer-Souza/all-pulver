import { Kanit_400Regular, Kanit_700Bold, useFonts } from '@expo-google-fonts/kanit';
import { NativeBaseProvider } from 'native-base';
import { View } from 'react-native';
import Transition from 'react-native-screen-transitions';
import { BlankStack } from 'react-native-screen-transitions/expo-router';
import { SlideFromRight } from '../src/transitions/presets';

console.warn = () => {};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Kanit_700Bold, Kanit_400Regular });

  if (!fontsLoaded) return <View />;

  return (
    <NativeBaseProvider>
      <BlankStack screenOptions={SlideFromRight()}>
        <BlankStack.Screen name="index" options={{ gestureEnabled: false }} />
        <BlankStack.Screen name="home" options={Transition.Presets.ZoomIn()} />
        <BlankStack.Screen name="pulverizacoes" />
        <BlankStack.Screen name="fazenda" />
        <BlankStack.Screen name="talhao" />
        <BlankStack.Screen name="calda" options={Transition.Presets.SlideFromBottom()} />
      </BlankStack>
    </NativeBaseProvider>
  );
}
