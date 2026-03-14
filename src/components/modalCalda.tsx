import { Ionicons } from '@expo/vector-icons';
import { Center, Divider, HStack, VStack } from 'native-base';
import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View, TextInput, TouchableOpacity, TextComponent } from 'react-native';


const App = (modal) => {

    console.log("Pode finalizar ou nao",modal.calda.finish)
    const send = () => {
        modal.caldaFinish(modal.calda.ha)
        modal.press()

       
    }


    return (

        <Modal
            
            animationType="slide"
            transparent={true}
            visible={modal.openOrClose}
            onRequestClose={() => {
                Alert.alert('Modal has been closed.');
                modal.press();
            }}>
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <TouchableOpacity style={{ top: 5, right: 5, position: 'absolute' }} onPress={() => modal.press()}>
                        <Ionicons size={30} color={"red"} name='close'></Ionicons>
                    </TouchableOpacity>
                    <Center bg={"#005db4"} h={12} w={'100%'} borderRadius={10}>
                    <Text style={{ fontSize: 15, fontWeight: 'bold' , color:'#fff' }}>{modal.calda.name}</Text>
                    </Center>
                    <VStack>
                    <View style={{width:'100%', marginTop:50}}>

                    {modal.calda?.produtos&&modal.calda?.produtos.map((p)=>{
                        return(
                        
                            <View key={p.name} style={{ borderBottomWidth:0.2,marginVertical:20, width:'100%', height:50  ,alignItems:'center', flexDirection:'row', justifyContent:'space-between'}}>

                            <Text style={{flex:1 , fontSize: 20, textAlign:'left', marginLeft:20}}>{p.name.toUpperCase()}</Text>
                            <Text style={{flex:1, textAlign:'right', fontSize:20, fontWeight:'bold', marginRight:20}}>{p.dos} {p.und}</Text>
                            </View>
                            
                           
                        )
                    })}
                    </View>
                    </VStack>
                    <VStack flex={1} justifyContent={'flex-end'}>
                        {!modal.calda.finish&&<Center pb={5}><Text style={{color:'grey'}}>Finalize a ultima calda para finalizar essa</Text></Center>}
                    {/* {modal.calda.ha!==modal.calda.haPulver&&
                    <TouchableOpacity disabled={!modal.calda.finish}  style={!modal.calda.finish?styles.buttonDisabled:styles.buttonPulver} onPress={() => send()}>
                        <Text style={{ fontWeight: 'bold', color: '#fff', fontSize: 20 }}>
                            Finalizar Calda
                        </Text>
                    </TouchableOpacity>
                    } */}
                    </VStack>


                    
                </View>
            </View>
        </Modal>


    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalView: {

        backgroundColor: 'white',
        borderRadius: 20,
        
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,

        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: "98%",
        height:'90%',
        gap: 20
    },
    buttonDisabled: {
        backgroundColor: '#999999',
        height: 40,
        width: 200,
        borderRadius: 10,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center'

    },
    buttonPulver: {
        backgroundColor: '#d42222',
        height: 40,
        width: 200,
        borderRadius: 10,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center'

    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    input: {
        marginTop: 10,
        backgroundColor: '#f3f3f3',
        width: 250,
        height: 50,
        borderRadius: 5,
        paddingHorizontal: 20,
        textAlign: 'left'


    }
});

export default App;