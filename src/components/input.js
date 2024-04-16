import { Ionicons } from '@expo/vector-icons';
import { Actionsheet, Box, Button, CheckIcon, Select, useDisclose } from 'native-base';
import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View, TextInput, TouchableOpacity, Keyboard } from 'react-native';

// PROPS
// unds:[] array de unidades
// description
// disabledSelect
// defaultUnf = Valor padrao de unidades
// bgAreaText = background de area de texto 
// wt= width do da area de texto
// }

const App = (props) => {
  const [und,setUnd] = useState(props.defaultUnd||props.unds[0])
  const {
    isOpen,
    onOpen,
    onClose
  } = useDisclose();



  return (
    <View style={styles.box}>
      <Text style={{ fontSize: 15, marginBottom: 5, fontWeight: 'bold' }}>{props.description}</Text>
      <View style={{ flexDirection: 'row', height: 50 }}>
        {!props.disableText&&
        
        <TextInput style={[styles.input,props.bgAreaText&&{backgroundColor:`${props.bgAreaText}`,width:`${props.wt}`}]} keyboardType='numbers-and-punctuation' value={props.value} keyboardAppearance='dark' onChange={(a)=>props.onChange(a)}>
        </TextInput>
        }


        
        
      <Button onPress={()=>{Keyboard.dismiss(),onOpen()}}  shadow={2} w={props.w||'12'} disabled={props.disabledSelect} backgroundColor={props.bgColorButton||'#0891b2'}  >
        <Text  style={{color:props.colorTextButton||'#fff'}}>{props.valueSelect}</Text>
      </Button>
      <Actionsheet isOpen={isOpen} onClose={onClose} >
        <Actionsheet.Content h={400} >
          <Box w="50%" h={60} px={4} justifyContent="center">
            <Text fontSize="16" color="gray.500" _dark={{
            color: "gray.300"
          }}>
              Selecione uma unidade
            </Text>
          </Box>
          {props?.unds.map((u,i)=>{
            return(
              
              <Actionsheet.Item  key={i} onPress={()=>{props.addSelect(u);onClose();}}>{u=='L'?"Litros":u}</Actionsheet.Item>
              
            )
          })}
          
        </Actionsheet.Content>
      </Actionsheet>

        
        {/* <View style={styles.und}>
          <Text>{props.und}</Text>
        </View> */}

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
  und: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    shadowOpacity: 0.07,
    width: 50,

  }


});

export default App;