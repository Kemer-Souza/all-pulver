import React from 'react';
import { StyleSheet, View, Text as RNText } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HeaderHome from '../components/headerHome';
import { Feather } from '@expo/vector-icons';
import { BarChart, Grid } from 'react-native-svg-charts';
import { Text as SVGText } from 'react-native-svg';

interface LabelsProps {
  x?: (index: number) => number;
  y?: (value: number) => number;
  bandwidth?: number;
  data?: number[];
}

export default function Home() {
  const navigation = useNavigation();
  const fill = '#20B441';
  const data = [50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109, 50, 15, 70, 95, 85, 60, 109];
  const CUT_OFF = 109;

  const Labels = ({ x, y, bandwidth, data }: LabelsProps) => (
    <>
      {data?.map((value, index) => (
        <SVGText
          key={index}
          x={x ? x(index) + (bandwidth! / 2) : 0}
          y={y ? (value < CUT_OFF ? y(value) - 10 : y(value) + 15) : 0}
          fontSize={14}
          fill={value >= CUT_OFF ? 'white' : '#480c0c'}
          alignmentBaseline={'center'}
          textAnchor={'middle'}
        >
          {value}
        </SVGText>
      ))}
    </>
  );

  return (
    <View style={{ backgroundColor: "#fff", flex: 1 }}>
      <HeaderHome title="All Drones" subTitle="Equipe Alpha" />
      <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 35 }}>
        <Feather name='chevron-left' size={32} style={{ marginLeft: 21 }} />
        <RNText style={{ flex: 1, textAlign: 'center', fontFamily: 'Kanit_700Bold', fontSize: 15 }}>Junho</RNText>
        <Feather name='chevron-right' size={32} style={{ marginRight: 21 }} />
      </View>
      <View style={{ justifyContent: 'center', height: 60, marginHorizontal: 24, paddingHorizontal: 13, paddingVertical: 10, marginTop: 10, borderRadius: 7, backgroundColor: '#fff', shadowOpacity: 0.2, shadowRadius: 1, shadowOffset: { height: 0, width: 1 } }}>
        <View style={{ flexDirection: 'row' }}>
          <RNText style={{ flex: 1, fontFamily: 'Kanit_700Bold' }}>Total Pulverizado</RNText>
          <RNText style={{ fontFamily: 'Kanit_700Bold' }}>150 ha</RNText>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}>
            <RNText style={{ fontFamily: 'Kanit_700Bold', marginRight: 4 }}>Meta</RNText>
            <Feather name='trending-up' />
          </View>
          <RNText style={{ fontFamily: 'Kanit_700Bold', color: '#20B441' }}>1000 ha</RNText>
        </View >
        <View >
          <BarChart animate style={{ position: 'absolute', height: 200, marginTop: 20 }} data={data} svg={{ fill }}>
            <Grid direction={Grid.Direction.HORIZONTAL} />
            <Labels />
          </BarChart>
        </View>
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
});
