import { Actionsheet, Box, Button, useDisclose } from 'native-base';
import React from 'react';
import { StyleSheet, Text, View, TextInput, Keyboard } from 'react-native';

interface InputProps {
  description: string;
  unds: string[];
  defaultUnd?: string;
  disabledSelect?: boolean;
  bgAreaText?: string;
  wt?: string | number;
  w?: string | number;
  value?: string;
  valueSelect?: string;
  disableText?: boolean;
  bgColorButton?: string;
  colorTextButton?: string;
  onChange: (value: any) => void;
  addSelect: (unit: string) => void;
}

const Input = (props: InputProps) => {
  const {
    isOpen,
    onOpen,
    onClose
  } = useDisclose();

  return (
    <View style={styles.box}>
      <Text style={styles.descriptionText}>{props.description}</Text>
      <View style={{ flexDirection: 'row', height: 50 }}>
        {!props.disableText &&
          <TextInput
            style={[
              styles.input,
              props.bgAreaText ? { backgroundColor: props.bgAreaText } : {},
              props.wt ? { width: props.wt as any } : {}
            ]}
            keyboardType='numbers-and-punctuation'
            value={props.value}
            keyboardAppearance='dark'
            onChangeText={(text) => props.onChange(text)}
          />
        }

        <Button
          onPress={() => { Keyboard.dismiss(); onOpen() }}
          shadow={2}
          w={(props.w as any) || '12'}
          isDisabled={props.disabledSelect}
          backgroundColor={props.bgColorButton || '#0891b2'}
        >
          <Text style={{ color: props.colorTextButton || '#fff' }}>{props.valueSelect}</Text>
        </Button>

        <Actionsheet isOpen={isOpen} onClose={onClose}>
          <Actionsheet.Content h={400}>
            <Box w="100%" h={60} px={4} justifyContent="center">
              <Text style={styles.actionsheetTitle}>
                Selecione uma unidade
              </Text>
            </Box>
            {props.unds?.map((u, i) => (
              <Actionsheet.Item
                key={i}
                onPress={() => { props.addSelect(u); onClose(); }}
              >
                {u === 'L' ? "Litros" : u}
              </Actionsheet.Item>
            ))}
          </Actionsheet.Content>
        </Actionsheet>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    height: 100,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  descriptionText: {
    fontSize: 15,
    marginBottom: 5,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#fff',
    width: '30%',
    height: '100%',
    textAlign: 'center',
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    fontWeight: 'bold',
    paddingHorizontal: 10,
  },
  actionsheetTitle: {
    fontSize: 16,
    color: "#a9a9a9",
  }
});

export default Input;
