import { View, Text, Image } from 'react-native'
import React from 'react'
import Fbb from '../assets/Fbb.svg';
import Twitterx from '../assets/Twitterx.svg';  
import Yttt from '../assets/Yttt.svg';

const SocialMedia = () => {
  return (
    <View style={Styles.container}>

        <View style={Styles.socialMediaContainer}>
        
            <Text style={{marginBottom:10}}>Social media account</Text>
        

        <View style={Styles.fbLink}>
            
            <Fbb width={18} height={18} /> 
            <Text style={{fontSize:11, marginLeft:10}}>https://www.facebook.com/FoodCareOfficial</Text>
        </View>

        <View style={Styles.fbLink}>
            <Twitterx width={18} height={18} />
            <Text style={{fontSize:11, marginLeft:10}}>https://x.com/FoodCare_Official</Text>
        </View>

        <View style={Styles.fbLink}>
            <Yttt width={18} height={18} />
            <Text style={{fontSize:11, marginLeft:10}}>https://www.youtube.com/@FoodCareChannel</Text>
        </View>

        </View>
      
    </View>
  )
}

export default SocialMedia

const Styles = {
    fbLink:{
        flexDirection:"row",
        paddingVertical:4
    },

    socialMediaContainer:{
        borderRadius:10,
        borderWidth:1,
        borderColor:"#EAEAEA",
        padding:10,
        backgroundColor:"#fff",
        marginTop:14,
    },
}