import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from "@expo/vector-icons";
import Modal from '../components/modal';
import Input from '../components/input';
import Header from '../components/header';
import { Divider } from 'native-base';
import { RootStackParamList } from '../routes/mainStack';
import { Produto, Calda } from '../types/domain';

type CaldaRouteProp = RouteProp<RootStackParamList, 'Calda'> & {
  params: {
    addProducts: (data: Partial<Calda>) => void;
  };
};

export default function CaldaScreen() {
  const navigation = useNavigation();
  const route = useRoute<CaldaRouteProp>();
  const [onModal, setOnModal] = useState(false);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [taxa, setTaxa] = useState(10);
  const [capacity, setCapacity] = useState(200);

  const openCloseModal = () => {
    setOnModal(!onModal);
  };

  const addProdutos = (produto: Produto) => {
    setProdutos([...produtos, produto]);
    openCloseModal();
  };

  const addTaxa = (t: number) => {
    setTaxa(t);
  };
  const addCapacity = (cap: number) => {
    setCapacity(cap);
  };

  const send = () => {
    if (route.params?.addProducts) {
      route.params.addProducts({
        produtos: [...produtos],
        config: { taxa, haPulver: 0 },
        cap: capacity
      });
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent={false} barStyle={'light-content'} backgroundColor={'#20B441'} />
      <Modal press={openCloseModal} addProdutos={addProdutos} openOrClose={onModal} />
      <Header title='Preparação de Calda' />
      <View style={styles.container2}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.configBox}>
            <Input
              description='Capacidade do Misturador'
              unds={['200', '300']}
              w='100'
              bgColorButton='#fff'
              colorTextButton='black'
              addSelect={(val) => addCapacity(Number(val))}
              valueSelect={String(capacity)}
              disableText
              onChange={() => {}}
            />

            <Divider mt={5} mb={5} />
            <Input
              description='Taxa de Vazão'
              unds={['8', '10', '12', '15']}
              w='100'
              bgColorButton='#fff'
              colorTextButton='black'
              addSelect={(val) => addTaxa(Number(val))}
              valueSelect={String(taxa)}
              disableText
              onChange={() => {}}
            />
          </View>

          <View style={styles.boxProducts}>
            <View style={styles.productsHeader}>
              <Text style={styles.title}>Produtos</Text>
              <TouchableOpacity style={styles.addButton} onPress={() => openCloseModal()}>
                <Ionicons size={30} color={"#20B441"} name='add-outline' />
              </TouchableOpacity>
            </View>
            {produtos.length !== 0 ? (
              <View style={styles.item}>
                {produtos.map((p, i) => (
                  <View key={i} style={styles.productRow}>
                    <Text style={styles.productName}>{p.name}</Text>
                    <Text style={styles.productDosage}>{p.dos} {p.und === 'l' ? 'Litros' : p.und}/ha</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={styles.emptyText}>Nenhum produto adicionado !</Text>
            )}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => send()}>
              <Text style={styles.buttonText}>
                Preparar
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: '#20B441',
  },
  container2: {
    paddingTop: 20,
    backgroundColor: '#f9f9f9',
    width: '100%',
    height: '100%',
    alignItems: 'center'
  },
  scrollView: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f6f6f6',
  },
  configBox: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 10
  },
  boxProducts: {
    backgroundColor: '#fff',
    flex: 1,
    width: '95%',
    borderRadius: 20,
    shadowOpacity: 0.08,
    marginTop: 10,
    minHeight: 250,
    alignSelf: 'center'
  },
  productsHeader: {
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center'
  },
  addButton: {
    right: 30,
    position: 'absolute'
  },
  item: {
    margin: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    borderRadius: 10
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  productName: {
    fontSize: 20,
    margin: 10,
    fontFamily: 'Kanit_400Regular'
  },
  productDosage: {
    margin: 10,
    fontFamily: 'Kanit_400Regular'
  },
  emptyText: {
    alignSelf: 'center',
    color: 'grey',
    marginVertical: 20,
    fontFamily: 'Kanit_400Regular'
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'flex-end'
  },
  button: {
    backgroundColor: '#20B441',
    height: 60,
    width: '90%',
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 50,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Kanit_700Bold'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#000',
    fontFamily: 'Kanit_700Bold'
  }
});
