import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View, TextInput, TouchableOpacity } from 'react-native';

const initial = {
    
        name: "",
        ha:''
    

}
const App = (modal) => {
    
    const [talhao,setTalhao] = useState(initial)

    const onChangeName = (a)=>{
        console.log(a)
        setTalhao({
            ...talhao,
            name: a

        })
        
    }
    const onChangeQtdHa= (a)=>{
        
        
        
        setTalhao({
            ...talhao,
            ha: a

        })
        

    }
    const send = ()=>{
        const text = talhao.ha.includes(',')?talhao.ha.replace(/,/g, "."):talhao.ha
        modal.addTalhao({name:talhao.name,ha:text})
        setTalhao(initial)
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
                        <Text style={{ fontSize: 15, fontWeight: 'bold' }}>Novo talhao</Text>


                        <View style={{justifyContent:'center', alignItems:'flex-start'}}>
                            <Text style={{ fontSize: 15 }}>Nome</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                <TextInput textAlign='left' enterKeyHint='next' name='name' style={styles.input} value={talhao.name} onChangeText={(a)=>onChangeName(a)} placeholder='Digite o nome' placeholderTextColor={"grey"} ></TextInput>

                            </View>
                        </View>
                        <View style={{justifyContent:'center', alignItems:'flex-start'}}>
                            <Text style={{ fontSize: 15 }}>Quantos Hectaes?</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                <TextInput  textAlign='left' keyboardType='numbers-and-punctuation' collapsable={true} style={[styles.input]} value={talhao.ha} onChangeText={(a)=>onChangeQtdHa(a)} placeholder='Digite a quantidade' placeholderTextColor={"grey"} ></TextInput>

                            </View>
                        </View>

                  

                        <Pressable disabled={!talhao.name&&talhao.haa<=0||false}
                            style={[styles.button, styles.buttonClose,{backgroundColor:!talhao.name&&talhao.ha<=0?'grey':'#2196F3'||'grey'}]}
                            onPress={() => {send()}}>
                            <Text style={styles.textStyle}>Adicionar talhao</Text>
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