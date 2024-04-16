import { Badge, Box, Center, Divider, Flex, HStack, Pressable, Spacer, Text, VStack, View } from "native-base";
import { Progress } from "native-base";

const calda = {
  haPulver: 10,//ha pulverizados

}
export default function cardCalda(props) {

  return <Box alignItems="center" m={2}>

    <Pressable onPress={()=>props.press(props.calda)}  w={'80'}>
      {({
        isHovered,
        isFocused,
        isPressed
      }) => {
        return <Box maxW="96" borderWidth="1" borderColor="coolGray.300" shadow="3" bg={isPressed ? 'coolGray.200' : isHovered ? 'coolGray.200' : 'coolGray.100'} p="5" rounded="8" style={{
          transform: [{
            scale: isPressed ? 0.96 : 1
          }]
        }}>
          <HStack alignItems="center">
            <Badge colorScheme="darkBlue" _text={{
              color: 'white',
              fontSize: 15
            }} variant="solid" rounded="4">
              {props.calda.name}
            </Badge>
            <Spacer />
            <Text fontSize={15} fontWeight={'black'} color="coolGray.800">
              {props.calda.ha} ha
            </Text>
          </HStack>
          {props.calda?.produtos.map((p, i) => {
            return (
              <HStack alignItems={'center'} justifyContent={'space-between'}>
                <Text color="coolGray.800" mt="3" fontWeight="medium" fontSize="sm">
                  {p.name}
                </Text>
                <Text mt="2" fontSize="sm" color="coolGray.700">
                  {p.dos} {p.und}
                </Text>
              </HStack>
            )

          })}


          {props.calda.haPulver?<Progress mt={2}  h={5} value={(props.calda.haPulver / props.calda.ha) * 100} colorScheme={"emerald"}>{`${((props.calda.haPulver / props.calda.ha) * 100).toFixed()}%`}</Progress>
          :<View mt={2} h={5} style={{width:'100%',alignItems:'center',borderRadius:10,backgroundColor:'#e5e5e5'}}><Text color={"black"} fontWeight={'bold'}>0%</Text></View>
          }
        </Box>
      }}
    </Pressable>



  </Box>;
}