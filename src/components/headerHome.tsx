import { Text, View } from "native-base";
import { Platform, StyleSheet } from "react-native";
import { Gear } from "phosphor-react-native";
import { Feather } from "@expo/vector-icons";
import React from "react";

interface HeaderHomeProps {
  title: string;
  subTitle: string;
}

export default function HeaderHome({ title, subTitle }: HeaderHomeProps) {
  return (
    <View style={styles.header}>
      <View style={{ marginLeft: 21, justifyContent: 'center' }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subTitle}>{subTitle}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 21, flexDirection: "row", justifyContent: 'flex-end', alignItems: 'center', marginRight: 21 }}>
        <Feather name="refresh-cw" size={25} style={{ marginRight: 15 }} />
        <Gear color="#8E8380" size={30} weight="bold" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 80,
    marginTop: Platform.OS === 'ios' ? 45 : 0,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 30,
    color: '#000',
    paddingTop: 25,
    fontFamily: 'Kanit_700Bold',
  },
  subTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#A29F9F',
    fontFamily: 'Kanit_700Bold',
    top: -8
  },
});
