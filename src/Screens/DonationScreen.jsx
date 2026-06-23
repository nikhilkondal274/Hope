import { View, Text, TouchableOpacity, Image, TextInput, ScrollView, StatusBar } from 'react-native';
import React from 'react';
import Icon from '../assets/calendar.svg'
import DonationCard from '../components/DonationCard';
import { useNavigation } from '@react-navigation/native';


const DonationScreen = () => {

  const navigation = useNavigation();
  return (

    
    <View style={Styles.container}>
      <StatusBar
                  translucent={false}
                  backgroundColor="#f0f0f0" 
                  barStyle="dark-content"
                />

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
          My Donation’s
        </Text>

        <View style={Styles.bellIcon}>
          <Image source={require('../assets/Bell.png')} />
        </View>
      </View>


      <View style={Styles.searchBar}>
        <TextInput placeholder="Search campaign..." />
        <Image source={require('../assets/Search.png')} />
      </View>

      <View style={{flexDirection:"row",alignItems:"center", justifyContent:"space-between", marginTop:10,paddingBottom:10}}>
                        <View>
                          <Text style={{fontSize:16}}>All Donations (10)</Text>
                        </View>
      
                        <View style={{flexDirection:"row", alignItems:"center", gap:5}}>
                          <Icon width={14} height={14}/>
                          <Text>Filter by date</Text>
                        </View>
      
                        </View>

                          <DonationCard  onCardPress={(item) => navigation.navigate("DonationDetail", { item })}  />
                       
                         
                       

    </View>

  );
};

export default DonationScreen;

const Styles = {

  container:{
    padding:20,
    flex:1,
    marginBottom:50,
     
  },

  AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginBottom: 12,
  },
};
