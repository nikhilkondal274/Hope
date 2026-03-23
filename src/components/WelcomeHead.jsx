import { View, Text,StyleSheet,Image } from 'react-native'
import React from 'react'

const WelcomeHead = () => {
  return (
    <View style={Styles.upperContainer}>
        <Image source={require('../assets/SmallLogo.png')}
        style={Styles.smallLogo} />

      <View>
        <Text style={Styles.welcomeText}>Welcome to Hope!</Text>
        <Text style={Styles.secondText}>Together, we can feed someone today.</Text>
      </View>

      </View>
  )
}

export default WelcomeHead

const Styles = StyleSheet.create({

    upperContainer: {
    backgroundColor: '#1E3A8A',
    height:'270',
    width:'390',
    paddingTop:20,
  },

  smallLogo:{
    marginTop:50,
    marginLeft: 20,

  },

  welcomeText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
    marginLeft: 20,

  },

  secondText: {
    color: 'white',
    marginLeft: 20,
    fontSize: 14,
  }
})
