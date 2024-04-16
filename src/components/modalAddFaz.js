import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View, TextInput, TouchableOpacity } from 'react-native';

const App = (modal) => {
    
    const [fazenda,setFazenda] = useState({
        name: "",
    
    })



    const onChangeName = (a)=>{
        setFazenda({
            ...fazenda,
            name: a

        })
        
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
                        <TouchableOpacity style={{top:5,right: 5, position: 'absolute' }} onPress={()=>modal.press()}>
                            <Ionicons size={30} color={"red"} name='close'></Ionicons>
                        </TouchableOpacity>
                        <Text style={{ fontSize: 15, fontWeight: 'bold' }}>Adicionar Fazenda</Text>


                        <View style={{justifyContent:'center', alignItems:'flex-start'}}>
                            <Text style={{ fontSize: 15 }}>Nome</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                <TextInput textAlign='left' style={styles.input} value={fazenda.name} onChangeText={(a)=>onChangeName(a)} placeholder='Digite o nome' placeholderTextColor={"grey"} ></TextInput>

                            </View>
                        </View>

                  

                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => {modal.addFazendas({name:fazenda.name,qtdTalhoes:0}),setFazenda({})}}>
                            <Text style={styles.textStyle}>Adicionar fazenda</Text>
                        </Pressable>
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
     
        backgroundColor: 'rgba(0,0,0,0.2)'
    },
    modalView: {
        
        backgroundColor: 'white',
        borderRadius: 20,
        justifyContent:'center',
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
        width: "90%",
        gap: 20
    },
    button: {
        borderRadius: 5,
        height:50,
        justifyContent:'center',
        width:'80%',
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
        marginTop:50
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
        marginTop:10,
        backgroundColor: '#f3f3f3',
        width: 250,
        height: 50,
        borderRadius: 5,
        paddingHorizontal: 20,
        textAlign:'left'


    }
});

export default App;