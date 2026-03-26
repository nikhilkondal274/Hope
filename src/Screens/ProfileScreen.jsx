import { View, Text, Image, ScrollView } from 'react-native'
import BioData from '../components/BioData'
import SocialMedia from '../components/SocialMedia'
import License from '../components/License'
import React from 'react'


const ProfileScreen = () => {
  return (
    <View style={Styles.container}>
                  <View style={Styles.AddCampaign}>
                          
                  <View style={{margin:"auto"}}>
                          <Text style={{ fontSize: 16, fontWeight: 'semibold', marginLeft:"88" }}>
                            Your profile
                          </Text>
                          </View>


                          <View style={{flexDirection:"row",gap:12}}>

                            <View style={Styles.bellIcon}>
                                      <Image source={require('../assets/Setti.png')} tintColor={"#1E3A8A"} />
                                    </View>

                          <View style={Styles.bellIcon}>
                                      <Image source={require('../assets/Bell.png')} tintColor={"#1E3A8A"} />
                                    </View>
                        </View>

                        </View>

                        <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{paddingBottom:100}}
                        >

                        <View style={Styles.profileArea}>
                          <Image source={require('../assets/userDP.png')}/>

                          <Text style={{fontWeight:"700",fontSize:18,marginTop:16}}>Emulo David</Text>
                          <Text style={{fontSize:18, fontWeight:"300", color:"#636363"}}>emulo.david@gmail.com</Text>

                        </View>

                        <BioData/>
                        <SocialMedia/>
                        <License/>
                       
                        
                        
                        </ScrollView>


    </View>
  )
}

export default ProfileScreen

const Styles = {
  container:{
    padding:20,
  },


  AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between"
   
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

  profileArea:{
    justifyContent:"center",
    alignItems:"center",
    marginTop:20,

  }

}