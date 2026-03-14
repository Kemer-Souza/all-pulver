import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons';
import ModalAddTalhao from '../../components/modalAddTalhao'
import { useState } from 'react';
import { Fab, Icon, NativeBaseProvider } from 'native-base';

const example = [
  // {
  //   name: 'Talhão 10',
  //   ha: 15
  // }
]

//PROVISORIO!! DEPOIS TROCA O "FAZENDA " POR fazName:route.params.fazName E TA TUDO CERTO!

export default function App({route}) {
  const navigation = useNavigation()
  const [modalAddFaz, setModalAddFaz] = useState(false)
  const [talhoes, setTalhoes] = useState(example)

 // console.log(route.params.fazName)


  const openCloseModal = () => {
    setModalAddFaz(!modalAddFaz)
  }

  const addFaz = (fazenda) => {
    console.log("Oque veio:", fazenda)
    setTalhoes([...talhoes, fazenda])
    openCloseModal()
  }

  return (
    <View style={styles.container}>
      <ModalAddTalhao press={openCloseModal} addTalhao={addFaz} openOrClose={modalAddFaz} ></ModalAddTalhao>
      <View style={styles.header}>
        <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => { navigation.goBack() }}>
          <Ionicons name='arrow-back' size={20} color={'#fff'}></Ionicons>

        </TouchableOpacity>
        <Text style={styles.title}>ALL DRONES</Text>
        
      </View>
      <View style={styles.body}>
        <View style={{ padding: 5 , alignItems:'center',marginTop:10}}>

          <Text style={{ fontWeight: 'bold', fontSize:20 }}>Fazenda</Text>
        </View>
        <ScrollView style={styles.box}>
          {talhoes.map((t,i) => (


            <TouchableOpacity onPress={()=>navigation.navigate("Talhao",{talhaoName:t.name, fazName:'Fazenda', haTotal:t.ha})} key={t.name} style={styles.card}>

              <Text style={styles.titleCad}>{t.name}</Text>
              <Text style={styles.subTitleCard}>{t.ha} Ha</Text>


            </TouchableOpacity>


          ))

          }

        </ScrollView>
        <TouchableOpacity onPress={()=>{openCloseModal()}}  style={{position:'absolute',right:35,bottom:80}}>
            <View style={{width:65,height:65, backgroundColor:'#20B441', justifyContent:'center', alignItems:'center',borderRadius:32}} renderInPortal={false} shadow={2} size="sm">
            <Ionicons name="add" size={30} color='#fff' />
                </View>
        </TouchableOpacity>
     

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#20B441',
    height: '100%'

  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 50,
    marginTop: Platform.OS == 'ios' ? 45 : 0,
    backgroundColor: '#20B441',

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
    height: 80,
    flexDirection:'row',
    justifyContent: 'space-between',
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
    fontSize: 15,

  },
  subTitleCard: {
    color: 'grey',
    fontSize: 15,
    marginTop: 10
  }



});
