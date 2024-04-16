import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, StyleSheet,Text,  Pressable, View, TextInput, TouchableOpacity } from 'react-native';
import Input from '../components/input'
import { CheckIcon, Select, Modal, VStack, Center, ScrollView} from 'native-base';


const initialState = {
    name: "",
    und: "Kg",
    dos: ""
}
const App = (props) => {

    const [produto, setProduto] = useState(initialState)



    const onChangeName = (a) => {
        setProduto({
            ...produto,
            name: a

        })

    }
    const onChangeDos = (a) => {
    
        setProduto({
            ...produto,
            dos: a.nativeEvent.text

        })
    }
   

    const addUnd = (a) => {
        setProduto({
            ...produto,
            und: a

        })
    }





    return (
        <View style={styles.centeredView}>
            <Modal
                animationPreset='fade'
                
                transparent={true}
                isOpen={props.openOrClose}

                onRequestClose={() => {
                    Alert.alert('Modal has been closed.');
                    props.press();
                }}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                    

                       
                        <TouchableOpacity style={{ top: 5, right: 5, position: 'absolute' }} onPress={() => props.press()}>
                            <Ionicons size={30} color={"red"} name='close'></Ionicons>
                        </TouchableOpacity>

                        
                        <Text style={{ fontSize: 15 ,marginTop:10}}>Nome do Produto</Text>
                        <TextInput  textAlign='left' style={styles.input} value={produto.name} onChangeText={(a) => onChangeName(a)} placeholder='Digite o nome' placeholderTextColor={"grey"} ></TextInput>
                        <Center>

                                <Text style={{ fontSize: 15 }}>Dosagem</Text>
                                <Input 
                                bgAreaText='#f6f6f6' 
                                wt="50%"
                                value={produto.dos}
                                valueSelect={produto.und} 
                                addSelect={addUnd}
                                defaultUnd='L'
                                onChange={onChangeDos} 
                                addUnd={addUnd} 
                                unds={['L','ml','Kg','g']}></Input>
                     
                        </Center>



                        <Pressable disabled={!produto.name||!produto.dos}
                            style={[styles.button, styles.buttonClose,(!produto.name|!produto.dos) && {backgroundColor:'grey'}]}
                            onPress={() => { props.addProdutos({ name: produto.name, dos: produto.dos, und: produto.und }), setProduto(initialState) }}>
                            <Text style={styles.textStyle}>Adicionar</Text>
                        </Pressable>
                    
                    </View>
                </View>
            </Modal>

        </View>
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
        shadowOffset: {
            width: 0,
            height: 2,

        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: "80%",
        gap: 10,
     
    },
    button: {
        borderRadius: 5,
        height: 50,
        justifyContent: 'center',
        width: '80%',
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',

    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    input: {
        backgroundColor: '#f3f3f3',
        width: 180,
        height: 50,
        borderRadius: 5,
        paddingHorizontal: 10,
        textAlign: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 20
    }
});

export default App;