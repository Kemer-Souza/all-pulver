import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, ScrollView ,SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from "@expo/vector-icons"
import Modal from '../components/modal'
import Input from '../components/input'
import Header from '../components/header'
import { useState } from 'react';
import { Divider, HStack, TextField ,StatusBar, Alert} from 'native-base';
import { LogBox } from 'react-native';


export default function App({route}) {
  const navigation = useNavigation()
  const [onModal, setOnModal] = useState(false)
  const [produtos, setProdutos] = useState([])
  const [taxa, setTaxa] = useState(10)

  LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
  ]);


  const openCloseModal = () => {
    setOnModal(!onModal)

  }


  const addProdutos = (produto) => { //Adiciona produtos ao array
    
    
    setProdutos([...produtos, produto])
    openCloseModal()
  }

  const addTaxa = (taxa) => {
    setTaxa(taxa)
  }

  const send = () => {
    route.params?.addProducts({
      produtos:[...produtos],
      config:{taxa,haPulver:0 }
    })
    navigation.goBack()
  }


 

  return (
    <View style={styles.container}>
      <StatusBar translucent={false} barStyle={'light-content'} backgroundColor={'#0066ff'}/>
      <Modal press={openCloseModal} addProdutos={addProdutos} openOrClose={onModal} ></Modal>
      <Header title='Preparação de Cauda'></Header>
      <View style={styles.container2}>
        <ScrollView style={{ width: '100%', height: '100%', backgroundColor: 'white', backgroundColor: '#f6f6f6', }}>
          <View style={{ flex: 5, backgroundColor: '#fff', borderRadius: 20, padding: 20, alignItems: 'center' }}>

            <HStack mt={5} w={'full'} justifyContent={'space-between'}>
              <Text style={{ color: 'grey' }}>Capacidade do Misturador:</Text>
              <Text style={{ fontWeight: 'bold' }}> 200L</Text>
            </HStack>

            <Divider mt={5} mb={5} />
            <Input
              description='Taxa de Vazão'
              unds={[8, 10, 12, 15]}
              defaultUnd='10'
              w='100'
              bgColorButton='#fff'
              colorTextButton='black'
              addSelect={addTaxa}
              valueSelect={taxa}
              disableText
            ></Input>

          </View>

          <View style={styles.boxProducts}>
            <View style={{ width: '100%', alignItems: 'center', marginTop: 30, marginBottom: 10, flexDirection: 'row', justifyContent: 'center' }}>
              <Text style={styles.title}>Produtos</Text>
              <TouchableOpacity style={{ right: 30, position: 'absolute' }} onPress={() => openCloseModal()}>
                <Ionicons size={30} color={"#0066ff"} name='add-outline'></Ionicons>
              </TouchableOpacity>

            </View>
            {produtos.length !== 0 ?

              <View style={styles.item}>

                {produtos?.map((p, i) => (

                  

                    <View key={i} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <Text style={{ fontSize: 20, margin: 20 }}>{p.name}</Text>
                      <Text style={{ margin: 20 }}>{p.dos} {p.und == 'l' ? 'Litros' : p.und}/ha</Text>
                    </View>
                  
                 

                ))

                }

              </View>
              : <Text style={{ alignSelf: 'center', color: 'grey', marginVertical: 20 }}>Nenhum produto adicionado !</Text>}





          </View>
          
          <View style={{ width: '100%', justifyContent: 'flex-end' }}>
            <TouchableOpacity style={styles.button} onPress={()=>send()}>
              <Text style={{ fontWeight: 'bold', color: '#fff', fontSize: 20 }}>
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
    backgroundColor: '#0066ff',
   
  },

  container2: {
    paddingTop: 20,
    backgroundColor: '#f9f9f9',
    width: '100%',
    height: '100%',


    alignItems: 'center'




  },
  input: {

    backgroundColor: '#fff',
    width: '50%',
    height: '100%',
    textAlign: 'center',
    borderRadius: 5,
    fontWeight: 'bold',
    paddingHorizontal: 10,


  }, box: {
    height: 100,
    width: '100%',
    marginTop: 5,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  boxProducts: {
    backgroundColor: '#fff',
    flex: 1,
    width: '100%',
    borderRadius: 20,
    shadowOpacity: 0.08,
    marginTop: 10,
    minHeight: 250
  },
  stretch: {
    width: 30,
    height: 30,
    marginRight: 10,
    resizeMode: 'stretch',
    

  },
  item: {
    margin: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    borderRadius: 10



  },
  imgProduct: {
    width: 100,
    height: 100,
    marginRight: 10,
    resizeMode: 'stretch',
  },
  button: {
    backgroundColor: '#0066ff',
    height: 60,
    width: '90%',
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 50,
    alignSelf: 'center',



    justifyContent: 'center',
    alignItems: 'center'

  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    color:'#000'
  }







});
