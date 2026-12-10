import { Extrapolation, interpolate } from 'react-native-reanimated';
import Transition, { type ScreenTransitionConfig } from 'react-native-screen-transitions';

// Push lateral no estilo iOS: a nova tela entra pela direita, a anterior recua
// um pouco para a esquerda e escurece. Arrastar da esquerda para a direita volta.
export const SlideFromRight = (
  config: Partial<ScreenTransitionConfig> = {},
): ScreenTransitionConfig => ({
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  screenStyleInterpolator: ({ progress, layouts: { screen: { width } } }) => {
    'worklet';
    const translateX = interpolate(progress, [0, 1, 2], [width, 0, -width * 0.3], Extrapolation.CLAMP);
    const opacity = interpolate(progress, [1, 2], [1, 0.7], Extrapolation.CLAMP);
    return {
      content: { style: { transform: [{ translateX }], opacity } },
    };
  },
  transitionSpec: {
    open: Transition.Specs.DefaultSpec,
    close: Transition.Specs.DefaultSpec,
  },
  ...config,
});
