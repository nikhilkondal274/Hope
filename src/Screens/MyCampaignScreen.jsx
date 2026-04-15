import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native'
import React from 'react'
import MyCampaign from '../components/MyCampaign'
import StyleTabs from '../components/StyleTabs'

const MyCampaignScreen = () => {
  return (
    <View style={{flex:1, padding:20}}>

      <View style={Styles.AddCampaign}>
                    <TouchableOpacity
                      onPress={() => Navigation.goBack()}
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
                      My Campaign
                    </Text>
      
      
                    <View style={Styles.bellIcon}>
                                <Image source={require('../assets/Bell.png')} />
                              </View>
                  </View>

                  <View style={Styles.searchBar}>
                                      <TextInput placeholder="Search campaign..." />
                                      <Image source={require('../assets/Search.png')} />
                                    </View>

      <StyleTabs/>

      <MyCampaign/>
    </View>
  )
}

export default MyCampaignScreen;

const Styles = {

  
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
  searchBar: {
    flexDirection: 'row',
    height: 45,
    borderColor: '#C3C3C3',
    borderWidth: 0.5,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom:12,
  },

}