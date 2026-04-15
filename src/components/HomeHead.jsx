import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import Icon from '../assets/HopeBell.svg';
import auth from "@react-native-firebase/auth";


const HomeHead = () => {

  const [selected, setSelected] = useState('campaign');
  const Navigation = useNavigation();
   const user = auth().currentUser;

  return (
    <View style={Styles.container}>
    <View style={Styles.upperArea}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: '8' }}>
          {user?.photoURL && ( <Image source={{ uri: user.photoURL }} style={{ width: 36, height: 36, borderRadius: 40}} /> )}
          <View style={Styles.leftContent}>
            <Text style={{ fontSize: 11, fontWeight: 400, color: '#919191' }}>
              Welcome
            </Text>
            <Text style={{ fontSize: 11, fontWeight: 700 }}>{user?.displayName}</Text>
          </View>
        </View>

        <View style={Styles.rightContent}>
          <Text style={{ fontSize: 11, fontWeight: 400, color: '#919191' }}>
            View As
          </Text>

          <View style={Styles.toggleContainer}>


            <TouchableOpacity
              style={[
                Styles.donorBtn,
                selected === 'campaign' && Styles.activeBtn,
              ]}
              onPress={() => {setSelected('campaign')
                Navigation.navigate('campaign')
              }} 
            >
              <Text
                style={[
                  Styles.donorText,
                  selected === 'campaign' && Styles.activeText,
                ]}
              >
                campaign
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                Styles.donorBtn,
                selected === 'donor' && Styles.activeBtn,
              ]}
              onPress={() => setSelected('donor')}
            >
              <Text
                style={[
                  Styles.donorText,
                  selected === 'donor' && Styles.activeText,
                ]}
              >
                Donor
              </Text>
            </TouchableOpacity>

            
          </View>

          <View style={Styles.bellIcon}>
            <Icon width={16} height={16} />
          </View>

          
        </View>

        

              
      </View>

      <View style={Styles.searchBar}>
              <TextInput placeholder="Search campaign, donor and more..." />
              <Image source={require('../assets/Search.png')} />
            </View>

      
      </View>

      
  )
}

export default HomeHead

const Styles = {

    

  upperArea: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    gap: 10,
    
  },

  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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

   toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderRadius: 30,
    padding: 2,
    alignSelf: 'center',
    backgroundColor: '#1e3b8a18',
  },
  donorBtn: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 25,
  },

  activeBtn: {
    backgroundColor: '#1E3A8A',
  },

  donorText: {
    color: '#2E4DA7',
    fontWeight: '500',
    fontSize: 12,
  },

  activeText: {
    color: 'white',
    fontSize: 12,
  },

   searchBar: {
    marginTop:20,
    flexDirection: 'row',
    height: 45,
    borderColor: '#C3C3C3',
    borderWidth: 0.5,
    borderRadius: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
  },


}