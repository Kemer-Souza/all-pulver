import { Ionicons } from "@expo/vector-icons";
import { Badge, Box, Center, Divider, Flex, HStack,  Pressable,  Spacer, Text, VStack, View } from "native-base";
import { Progress } from "native-base";
import { StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native'

export default function cardCalda(props) {
    const navigation = useNavigation()
    return (
    <View style={styles.header}>
    <TouchableOpacity style={{ marginLeft: 20 , position:'absolute', left:2}} onPress={() => { navigation.goBack() }}>
      <Ionicons name='arrow-back' size={20} color={'#fff'}></Ionicons>

    </TouchableOpacity>
    <Text style={styles.title}>{props.title}</Text>
  </View>)
  }

  const styles = StyleSheet.create({
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: Platform.OS == 'ios' ? 45 : 0,
    backgroundColor: '#0066ff',

  },
  title: {
    fontWeight: 'bold',
    position:'absolute',
    marginLeft: 125,
    color: '#fff'
  },})