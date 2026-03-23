import { View, Text, Image, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react';

const ThankYouScreen = () => {

const navigation = useNavigation();
const [loading, setLoading] = useState(false);



  return (
    <View style={Styles.container}>
      <View style={Styles.upperHead}>
        <View style={{alignItems:"center"}}>
        <Image source={require('../assets/Tick.png')}/>
        <Text style={{color:"#fff", fontSize:26, fontWeight:"700", textAlign:"center", marginTop:16}}>Campaign Summited for Review!</Text>
      </View>
      </View>


        <View >

      <Text style={{textAlign:"center",fontSize:14, paddingHorizontal:18, marginTop:20}}>
        <Text style={{ fontWeight: "700"   
         }}>Congratulations!</Text>
         {" "}Your campaign has been successfully submitted and is now under review. You will be notified once the review is complete.
        </Text>

      </View>

      <View style={{padding:20, marginTop: "auto", }}>

        <TouchableOpacity 
        onPress={()=>{
            setLoading(true);
            setTimeout(()=>{
            navigation.navigate('campaign');
            },200);
        }}
        style={{width:"100%", height:55, borderWidth:1, borderColor:"#1E3A8A", borderRadius:5, justifyContent:"center", alignItems:"center"}}>


            <Text style={{color:"#1E3A8A", fontSize:16}}>Go to Campaign</Text>
        </TouchableOpacity>
      </View>

      


    </View>
  )
}

export default ThankYouScreen

const Styles = {

    container:{
    
        flex: 1, 
    
        
    },

    upperHead:{

     height: 315,
     width: "100%",
     backgroundColor: "#1E3A8A",
    justifyContent: "center", 
    alignItems: "center", 
        
    }
}