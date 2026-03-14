import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, Pressable, View, TextInput, TouchableOpacity } from 'react-native';
import Input from '../components/input';
import { Modal, Center } from 'native-base';
import { Produto } from '../types/domain';

interface ModalProps {
  openOrClose: boolean;
  press: () => void;
  addProdutos: (produto: Produto) => void;
}

const initialState: Produto = {
  name: "",
  und: "Kg",
  dos: ""
};

const ProductModal = ({ openOrClose, press, addProdutos }: ModalProps) => {
  const [produto, setProduto] = useState<Produto>(initialState);

  const onChangeName = (name: string) => {
    setProduto({ ...produto, name });
  };

  const onChangeDos = (dos: string) => {
    setProduto({ ...produto, dos });
  };

  const addUnd = (und: string) => {
    setProduto({ ...produto, und });
  };

  const handleAdd = () => {
    if (produto.name && produto.dos) {
      addProdutos(produto);
      setProduto(initialState);
    }
  };

  return (
    <Modal
      isOpen={openOrClose}
      onClose={press}
      animationPreset='fade'
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <TouchableOpacity style={styles.closeButton} onPress={press}>
            <Ionicons size={30} color={"red"} name='close' />
          </TouchableOpacity>

          <Text style={styles.label}>Nome do Produto</Text>
          <TextInput
            textAlign='left'
            style={styles.input}
            value={produto.name}
            onChangeText={onChangeName}
            placeholder='Digite o nome'
            placeholderTextColor={"grey"}
          />
          
          <Center>
            <Text style={styles.label}>Dosagem</Text>
            <Input
              description=""
              bgAreaText='#f6f6f6'
              wt="50%"
              value={String(produto.dos)}
              valueSelect={produto.und}
              addSelect={addUnd}
              unds={['L', 'ml', 'Kg', 'g']}
              onChange={(val) => onChangeDos(val)}
            />
          </Center>

          <Pressable
            disabled={!produto.name || !produto.dos}
            style={[
              styles.button,
              styles.buttonClose,
              (!produto.name || !produto.dos) && { backgroundColor: 'grey' }
            ]}
            onPress={handleAdd}
          >
            <Text style={styles.textStyle}>Adicionar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    justifyContent: 'center',
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "80%",
    gap: 10,
  },
  closeButton: {
    top: 5,
    right: 5,
    position: 'absolute'
  },
  label: {
    fontSize: 15,
    marginTop: 10,
    fontFamily: 'Kanit_400Regular'
  },
  button: {
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    width: '80%',
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: '#20B441',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Kanit_700Bold'
  },
  input: {
    backgroundColor: '#f3f3f3',
    width: '100%',
    height: 50,
    borderRadius: 5,
    paddingHorizontal: 10,
    textAlign: 'center',
    fontFamily: 'Kanit_400Regular'
  }
});

export default ProductModal;
