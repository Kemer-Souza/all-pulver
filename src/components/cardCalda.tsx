import React from 'react';
import { Badge, Box, HStack, Pressable, Spacer, Text, View, Progress } from "native-base";

export interface Produto {
  name: string;
  dos: string | number;
  und: string;
}

export interface CaldaData {
  name: string;
  ha: number;
  haPulver?: number;
  produtos: Produto[];
}

interface CardCaldaProps {
  calda: CaldaData;
  press: (calda: CaldaData) => void;
}

export default function CardCalda({ calda, press }: CardCaldaProps) {
  const percentage = calda.haPulver ? (calda.haPulver / calda.ha) * 100 : 0;

  return (
    <Box alignItems="center" m={2}>
      <Pressable onPress={() => press(calda)} w={'80'}>
        {({ isHovered, isFocused, isPressed }) => (
          <Box
            maxW="96"
            borderWidth="1"
            borderColor="coolGray.300"
            shadow="3"
            bg={isPressed ? 'coolGray.200' : isHovered ? 'coolGray.200' : 'coolGray.100'}
            p="5"
            rounded="8"
            style={{
              transform: [{ scale: isPressed ? 0.96 : 1 }]
            }}
          >
            <HStack alignItems="center">
              <Badge
                colorScheme="darkBlue"
                _text={{ color: 'white', fontSize: 15 }}
                variant="solid"
                rounded="4"
              >
                {calda.name}
              </Badge>
              <Spacer />
              <Text fontSize={15} fontWeight={'black'} color="coolGray.800">
                {calda.ha} ha
              </Text>
            </HStack>
            {calda.produtos.map((p, i) => (
              <HStack key={i} alignItems={'center'} justifyContent={'space-between'}>
                <Text color="coolGray.800" mt="3" fontWeight="medium" fontSize="sm">
                  {p.name}
                </Text>
                <Text mt="2" fontSize="sm" color="coolGray.700">
                  {p.dos} {p.und}
                </Text>
              </HStack>
            ))}

            {calda.haPulver ? (
              <Progress
                mt={2}
                h={5}
                value={percentage}
                colorScheme={"emerald"}
              >
                <Text color="white" fontSize="xs" fontWeight="bold">
                  {`${percentage.toFixed()}%`}
                </Text>
              </Progress>
            ) : (
              <View
                mt={2}
                h={5}
                style={{
                  width: '100%',
                  alignItems: 'center',
                  borderRadius: 10,
                  backgroundColor: '#e5e5e5',
                  justifyContent: 'center'
                }}
              >
                <Text color={"black"} fontWeight={'bold'} fontSize="xs">
                  0%
                </Text>
              </View>
            )}
          </Box>
        )}
      </Pressable>
    </Box>
  );
}
