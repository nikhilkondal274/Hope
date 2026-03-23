import { View, Image, Button } from 'react-native'
import React, { useEffect } from 'react'



const SplashScreen = ({ navigation }) => {

    useEffect(() => {
        setTimeout(() => {
            navigation.replace('LoginScreen');
        }, 500);
    }, []);


  return (
    <View style={Styles.Container}>

        <View>
        <Image source={require('../assets/Splash.png')}
         style={Styles.Logo} />

         <Image source={require('../assets/Logo.png')}
         style={Styles.MainLogo} />
         </View>

         <Image source={require('../assets/Watermark.png')}
         style={Styles.WaterMark} />
    
        
        </View>

  )
}

export default SplashScreen

const Styles = {

    Container: {
        flex: 1,
        position: 'relative',
        
    },

    Logo: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },

    MainLogo:{
       
        width: '150',
        height: '150',
        resizeMode: 'contain',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -75 }, { translateY: -75 }],

    },

    WaterMark:{
        width: '300',
        height: '300',
        resizeMode: 'contain',
        position: 'absolute',
        bottom: 50,
        left: -60,
    
    },
    
    LoginButton: {
        position: 'absolute',
        bottom: 50,
        left: '50%',
        
    }

        
}