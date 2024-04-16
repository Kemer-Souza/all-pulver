import { StyleSheet, Text, View,Image, TouchableOpacity } from 'react-native';
import {useNavigation} from '@react-navigation/native'



export default function App() {
  const navigation = useNavigation()

  
  return (
    <View style={styles.container}>
      <View style={styles.container}>
      <Image source={require('../../assets/1.png')}  style={styles.stretch}/>

      </View>
      <View on style={styles.container2}>
        {/* <TouchableOpacity style={styles.box} onPress={()=>navigation.navigate('Calda')}>
          <Image source={require('../../assets/clean-water.png')} style={{height:50,width:50 ,resizeMode:'cover'}} />
          <Text style={styles.titleBox}>
            Preparação de Calda
          </Text>

        </TouchableOpacity > */}
        <TouchableOpacity style={styles.box} onPress={()=>navigation.navigate('Pulver')} >
        <Image source={require('../../assets/drone.png')} style={{height:50,width:50 ,resizeMode:'cover'}} />
          <Text style={styles.titleBox}>
            Pulverizações
          </Text>

        </TouchableOpacity>
        
      </View>
      
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  container2: {
    flex: 2,
    display:'flex',
    flexDirection:'row',
    width:'100%',
    height:'100%',
    padding:30,
    justifyContent:'space-around'
    
    

  },
  box:{
    width:150,
    height:150,
    borderRadius:20,
    justifyContent:'center',
    alignItems:'center',
    elevation:30,
    backgroundColor:'white',
    shadowColor:'back',
    shadowOpacity:0.1,
    
    
    
  },
  titleBox:{
   
    color:'black',
    fontSize:18,
    fontWeight:'600',
    textAlign:'center',
    marginTop:10
    
  },
  stretch: {
    width: 150,
    height: 100,
    resizeMode: 'stretch',
  }
});
