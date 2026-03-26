import { View, Text, Image } from 'react-native'
import React from 'react'

const SocialMedia = () => {
  return (
    <View style={Styles.container}>

        <View style={Styles.socialMediaContainer}>
        
            <Text style={{marginBottom:10}}>Social media account</Text>
        

        <View style={Styles.fbLink}>
            <Image source={require('../assets/fb.png')}/>
            <Text style={{fontSize:11, marginLeft:10}}>https://www.facebook.com/FoodCareOfficial</Text>
        </View>

        <View style={Styles.fbLink}>
            <Image source={require('../assets/x.png')}/>
            <Text style={{fontSize:11, marginLeft:10}}>https://x.com/FoodCare_Official</Text>
        </View>

        <View style={Styles.fbLink}>
            <Image source={require('../assets/yt.png')}/>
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