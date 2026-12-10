import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, ScrollView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router'
import { setAddProducts } from '../../services/caldaBridge'
import { Ionicons } from '@expo/vector-icons';
import CardCalda from '../../components/cardCalda'
import { useEffect, useState } from 'react';
import { Center, Divider, HStack, VStack } from 'native-base';
import ModalCalda from '../../components/modalCalda'


const example = []
// {
//     name: 'Cauda 1',
//     ha: 20,
//     haPulver:0, //hectares Pulverizados
//     qtd: 200,
//     produtos: [{
//         name: 'scalt',
//         dos: 50,
//         und: 'g',
//     },
//     {
//         name: 'oleo',
//         dos: 235,
//         und: 'ml'
//     }]
// }
export default function App() {
    const router = useRouter()
    const params = useLocalSearchParams<{ talhaoName: string; fazName: string; haTotal: string }>()
    const route = { params: { talhaoName: params.talhaoName, fazName: params.fazName, haTotal: Number(params.haTotal) } }
    const [produtos, setProdutos] = useState([])
    const [aplicacao, setAplicacao] = useState({ taxa: 10, haPulver: 0, haTotal: route.params.haTotal }) //configurações da calda/aplicação
    const [caldas, setCaldas] = useState([])
    const [modalCalda,setModalCalda] = useState({openOrClose:false, calda:{},finish:false})
    



    const changeModal = (caldaFirst)=>{
        let finish = false
         caldas.forEach((c,i)=>{ //Faz uma analise para ver se a ultima calda foi finalizada
            if (caldaFirst?.name == caldas[i]?.name){                
                finish = caldas[i-1]?.haPulver == caldas[i-1]?.ha
            }
           
        })
        
        setModalCalda({calda:{...caldaFirst,finish:finish}||{},openOrClose:!modalCalda.openOrClose})
    }
    const addProducts = (novo) => {
        console.log("CHEGOU ???", novo)
        const caldasTemp = addCalda(novo.produtos, novo.config, novo.cap) //BOTEI NOVO.CAP AQUI TBM PRA MANDAR PARA A PREPARAÇÃO


        setCaldas(caldasTemp)
        setAplicacao(novo.config)
        setProdutos(novo.produtos)

    }

    const formatNumer = (number) => {
        try {
            number = Number.parseFloat(number)

            if (Number.isInteger(number)) {
                return number
            } else {
                return number.toFixed(2)
            }

        } catch (error) {
            console.log("DEU ANOOO")
        }
    }
    console.log(`TALHAO PULVERIZADO ${aplicacao.haPulver} DE ${route.params.haTotal}`)
    console.log("APLICAÇAO",aplicacao)
    // Adicionar produtos que veio da tela de calda
    // criar as caldas com o produtos e as dosagens

    //console.log("Variaveis da Tela:", config)

    const addCalda = (produtos, config,cap) => {

        const limit = cap / config?.taxa  // ESTAVA 200 PADRAO NO LUGAR DO CAP, MAS TROQUEI SÓ PRA DEIXAR DINAMICO
        let haTotal = route.params.haTotal
        const taxaAplicacao = config.taxa

        const qtdCaldas = Math.ceil(haTotal / limit)
        let arrayCaldas = []
        let haRest = 0
        haRest = haTotal
        for (let i = 1; i <= qtdCaldas; i++) {
            let ha = formatNumer(haRest > limit ? limit : haRest)// Se o restante for maior que o limite(200/taxa de aplicação) recebe o limite se nao recebe o restante.
            haRest = haRest - limit


            arrayCaldas.push({
                name: `Calda ${i}`,
                ha: ha,
                qtd: ha * taxaAplicacao,
                haPulver: 0
            })
        }

        //ate aqui ele cria os nomes da caldas e divide os ha para cada calda

        //@ Agr vamos fazer dois maps, um para criar calda e outro pra criar os produtos da calda@//

        const caldasTemp = arrayCaldas.map((calda) => { //Vai percorre a quantidade de caldas para cria-las

            const produtosDaCalda = produtos?.map((p) => {  //Vai percorrer os produtos da calda e calcula-los

                let unidade = p.und
                let dosagem = p.dos
                if (unidade == 'g' || unidade == 'ml') dosagem = dosagem / 1000

                if (unidade == 'Kg' || unidade == 'L') dosagem = dosagem * calda.ha

                if (unidade == 'ml') {
                    unidade = 'L'
                    dosagem = calda.ha * dosagem
                }

                if (unidade == 'g') {
                    unidade = 'Kg'
                    dosagem = dosagem * calda.ha
                }


                return {
                    name: p.name,
                    dos: formatNumer(dosagem),
                    und: unidade
                }

            })
            return {
                ...calda,
                produtos: produtosDaCalda

            }



        })


        return caldasTemp

        //Fazer a logica de distribuição de caldas

    }

    const calcularCaldaTotal = () => {
        let o = 0
        caldas.forEach((c) => {
            o = c.qtd + o
        })
        return o
    }

    const calcularProdutoLiquido = () => {

        let qtdProdutoLiquido = 0
        caldas.forEach((c) => {

            c.produtos?.forEach((p) => {

                if (p.und == 'L') {
                    qtdProdutoLiquido = qtdProdutoLiquido + Number.parseFloat(p.dos)
                }
            })

        })
        return formatNumer(qtdProdutoLiquido)

    }
    const calcularProdutoSolido = () => {

        let qtdProdutoSolido = 0
        caldas.forEach((c) => {

            c.produtos?.forEach((p) => {


                if (p.und == 'Kg') {
                    qtdProdutoSolido = qtdProdutoSolido + Number.parseFloat(p.dos)
                }
            })

        })
        return formatNumer(qtdProdutoSolido)

    }

    const lancarPulver = (value) => {
        let valor = value
        let haTotalPulverizado = 0
        console.log("Ha PULVER ", aplicacao.haPulver)
        console.log("Ha TOTAL ", route.params.haTotal)
        if (aplicacao.haPulver !== route.params.haTotal) {
            let novaCalda = caldas.map((c, i) => {

                if (c.ha == c.haPulver) {
                    return c
                }

                if (valor <= 0) return c

                if (c.haPulver == c.ha) return c

                if (valor > c.ha) valor = c.ha
                if (valor > c.ha - c.haPulver) valor = c.ha - c.haPulver
                if (caldas.length == i + 1 && c.haPulver == c.ha) return c

                c.haPulver = c.haPulver + valor
                valor = valor - c.haPulver
                return c
            })
            caldas.forEach((q) => {

                haTotalPulverizado = haTotalPulverizado + Number.parseFloat(q.haPulver)
            })


            setAplicacao({ ...aplicacao, haPulver: haTotalPulverizado })
            setCaldas(novaCalda)
        }
    }





    return (
        <View style={styles.container}>
            <ModalCalda openOrClose={modalCalda.openOrClose} press={changeModal} caldaFinish={lancarPulver} calda={modalCalda.calda}/>
            <View style={styles.header}>
                <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => { router.back() }}>
                    <Ionicons name='arrow-back' size={20} color={'#fff'}></Ionicons>

                </TouchableOpacity>
                <Text style={styles.title}>ALL DRONES</Text>
            </View>
            <View style={styles.body}>
                <View style={{ alignItems: 'center', marginTop: 10 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 20 }}>Fazenda {route.params.fazName}</Text>
                </View>
                <View style={styles.box}>
                    <View style={{ padding: 5, alignItems: 'center' }}>

                        <Text style={{ fontWeight: 'bold', fontSize: 20 }}>{route.params.talhaoName}</Text>
                    </View>


                    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, borderRadius: 20 }}>
                        <View>

                            <VStack alignSelf={'center'} justifyContent={'center'} alignItems={'center'}>
                                {caldas && caldas.map((c, i) => {
                                    return (

                                        <CardCalda press={changeModal} key={i} calda={c}></CardCalda>
                                    )


                                })}


                                {caldas.length > 0 ?
                                    <Text style={{ color: 'grey' }}>Ao finalizar uma calda, clique em finalizar calda</Text>
                                    :
                                    <>
                                        <Text style={{ color: 'grey', fontWeight: 'bold', fontSize: 15, textAlign: 'center', marginBottom: 10, marginTop: '70%' }}>Voce ainda nao iniciou essa pulverização ! </Text>
                                        <Text style={{ color: 'grey' }}>Clique para Iniciar </Text>
                                    </>
                                }
                            </VStack    >
                        </View>
                        {caldas.length > 0 &&
                            <VStack m={5}>
                                <HStack justifyContent={'space-between'} mb={2}>
                                    <Text style={{ fontWeight: 'bold', fontSize: 15 }}>Hectares Totais: </Text>
                                    <Text>{formatNumer(route.params.haTotal)} Ha</Text>
                                </HStack>
                                <HStack justifyContent={'space-between'} mb={2} >
                                    <Text style={{ fontWeight: 'bold', fontSize: 15 }}>Total de produtos Líquidos: </Text>
                                    <Text>{calcularProdutoLiquido()} Litros</Text>
                                </HStack>
                                <HStack justifyContent={'space-between'} mb={2} >
                                    <Text style={{ fontWeight: 'bold', fontSize: 15 }}>Total de produtos Sólidos: </Text>
                                    <Text>{calcularProdutoSolido()} Kg</Text>
                                </HStack>
                                <Divider mb={2} />
                                <HStack justifyContent={'space-between'} >
                                    <Text style={{ fontWeight: 'bold', fontSize: 18 }}>Total de calda: </Text>
                                    <Text style={{ fontSize: 18 }}>{calcularCaldaTotal()} Litros</Text>
                                </HStack>
                            </VStack>
                        }
                    </ScrollView>
                </View>
                {caldas.length <= 0 ?
                    <TouchableOpacity style={styles.buttonInit} onPress={() => { setAddProducts(addProducts); router.push('/calda') }}>
                        <Text style={{ fontWeight: 'bold', color: '#fff', fontSize: 20 }}>
                            Iniciar Pulverização
                        </Text>
                    </TouchableOpacity>
                    :


                    <TouchableOpacity style={styles.buttonPulver} onPress={() => lancarPulver(10)}>
                        <Text style={{ fontWeight: 'bold', color: '#fff', fontSize: 20 }}>
                            Lançar Pulverização
                        </Text>
                    </TouchableOpacity>



                }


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
        marginTop: 20,
        borderRadius: 10,
        shadowOpacity: 0.1,
        height: '80%'
    },
    card: {
        height: 80,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
    },
    buttonInit: {
        backgroundColor: '#00aa00',
        height: 60,
        width: '90%',
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 50,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center'

    },
    buttonPulver: {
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



});
