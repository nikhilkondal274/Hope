import { View, Text,TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const BottomButton = ({nextScreen}) => {

  const Navigation = useNavigation();


  return (
    <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:50}}>
              
                         <TouchableOpacity style={{height:55, width:55, borderColor:"#1e3a8a", borderWidth:1, borderRadius:6, justifyContent:"center", alignItems:"center"}}>
                          <Image source={require('../assets/Arrow.png')}/>
                        </TouchableOpacity>   
              
                          <TouchableOpacity
                          onPress={()=>Navigation.navigate(nextScreen)}
                          style={{height:55, width:255, backgroundColor:"#1e3a8a", borderRadius:6, justifyContent:"center", alignItems:"center"}}>
                          <Text style={{color:"#ffffff", fontSize:16}}>Save & Continue</Text>
                        </TouchableOpacity>
              
                        </View>
  )
}

export default BottomButton