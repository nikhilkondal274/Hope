import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import React from 'react';
import Icon from '../assets/calendar.svg'
import DonationCard from '../components/DonationCard';


const DonationScreen = () => {
  return (

    <View style={Styles.container}>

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

                        <ScrollView 
                        showsVerticalScrollIndicator={false}
                        >
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                          <DonationCard/>
                        </ScrollView>

    </View>

  );
};

export default DonationScreen;

const Styles = {

  container:{
    padding:20,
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
