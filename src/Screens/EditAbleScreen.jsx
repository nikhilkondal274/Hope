import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const EditAbleScreen = () => {
    const navigation = useNavigation();
  return (
    <View style={Styles.container}>

      <View style={Styles.AddCampaign}>
                    <TouchableOpacity
                      onPress={() => navigation.goBack()}
                      style={{
                        height: 38,
                        width: 38,
                        borderRadius: 25,
                        borderWidth: 0.8,
                        borderColor: '#c7c8c8',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Image source={require('../assets/Backbtn.png')} />
                    </TouchableOpacity>
            
                    <Text style={{ fontSize: 16, fontWeight: 'semibold' }}>
                      Edit Profile
                    </Text>
      
      
                    <View style={Styles.bellIcon}>
                                <Image source={require('../assets/Bell.png')} />
                              </View>
                  </View>

                  <View style={Styles.profileArea}>

                  </View>
    </View>
  )
}



export default EditAbleScreen

const Styles = {

    container: {
        
        padding:20,
    },

         AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between",
  },

   bellIcon: {
    borderRadius: 50,
    borderColor: '#cacbcb',
    borderWidth: 0.5,
    height: 38,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

}