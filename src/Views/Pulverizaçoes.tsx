import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons';
import ModalAddFazenda from '../components/modalAddFaz'
import { useState } from 'react';


const example = [
  {
    name: 'Bacuri',
    qtdTalhoes: 15
  }
]

export default function App() {
  const navigation = useNavigation()
  const [modalAddFaz, setModalAddFaz] = useState(false)
  const [fazendas, setFazendas] = useState(example)


  const openCloseModal = () => {
    setModalAddFaz(!modalAddFaz)
  }

  const addFaz = (fazenda) => {
    console.log("Oque veio:", fazenda)
    setFazendas([...fazendas, fazenda])
    openCloseModal()
  }

  return (
    <View style={styles.container}>
      <ModalAddFazenda press={openCloseModal} addFazendas={addFaz} openOrClose={modalAddFaz} ></ModalAddFazenda>
      <View style={styles.header}>
        <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => { navigation.goBack() }}>
          <Ionicons name='arrow-back' size={20} color={'#fff'}></Ionicons>

        </TouchableOpacity>
        <Text style={styles.title}>Pulverizaçoes</Text>
      </View>
      <View style={styles.body}>
        
        <View style={{flexDirection:'row',justifyContent:'flex-end', marginRight:15}}>
          <TouchableOpacity onPress={() => openCloseModal()}>
            <Ionicons name='add-circle' size={40} color={'#0066ff'}></Ionicons>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.box}>
        <View style={{ flexDirection: 'row',justifyContent:'center', padding: 5 , marginBottom:10}}>

<Text style={{ fontWeight: 'bold' , textAlign:'center', fontSize:18}}>Selecione uma fazenda</Text>
</View>
          {fazendas.map((p,i) => (


            <TouchableOpacity key={p.name} style={styles.card} onPress={()=> navigation.navigate('Fazenda',{fazName:p.name})}>

              <Text style={styles.titleCard}>{p.name}</Text>
              <Text style={styles.subTitleCard}>{p.qtdTalhoes} Talhoes</Text>


            </TouchableOpacity>


          ))

          }

        </ScrollView>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0066ff',
    height: '100%'

  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 50,
    marginTop: Platform.OS == 'ios' ? 45 : 0,
    backgroundColor: '#0066ff',

  },
  title: {
    fontWeight: 'bold',
    marginLeft: '30%',
    color: '#fff'
  },
  body: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f6f6f6',
    padding: 15,


  },
  box: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 10,
    marginTop: 10,
    borderRadius: 10,
    shadowOpacity: 0.9,
    height: '100%'
  },
  card: {
    height: 100,
    justifyContent: 'center',
    alignItems:'center',
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowOpacity: 0.1,
    shadowOffset: {
      bottom: 10
    },
    elevation: 0.8,
    padding: 20,
    gap: 1

  },
  titleCard: {
    fontWeight: 'bold',
    fontSize: 20,

  },
  subTitleCard: {
    color: 'grey',
    fontSize: 12,
    marginTop: 10
  }



});
