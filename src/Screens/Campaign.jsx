import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import HomeHead from '../components/HomeHead'
import BitcoinCard from '../components/BitcoinCard'
import GraphChart from '../components/GraphChart'
import GreenGraph from '../components/GreenGraph'
import CampaignCard from '../components/CampaignCard'
import DonationCard from '../components/DonationCard'
import Navbar2 from '../Screens/Navbar2'
import { useNavigation } from '@react-navigation/native'




const Campaign = () => {
const Navigation = useNavigation();

Navigation.navigate('Navbar2'); 


  return (
    <View style={Styles.container}>
      <HomeHead/>
      <ScrollView showsVerticalScrollIndicator={false}>
    <View style={{marginTop:20}}>
    <View style={Styles.row}>
        <View style={Styles.card}>
          <Text style={Styles.title}>Total Raised</Text>
          <Text style={[Styles.value, { color: "#2E4A9E" }]}>$51023</Text>
        </View>

        <View style={Styles.card}>
          <Text style={Styles.title}>Total Donor</Text>
          <Text style={[Styles.value, { color: "#F39C12" }]}>148</Text>
        </View>
      </View>

      <View style={Styles.row}>
        <View style={Styles.card}>
          <Text style={Styles.title}>Active Campaigns</Text>
          <Text style={[Styles.value, { color: "#27AE60" }]}>10</Text>
        </View>

        <View style={Styles.card}>
          <Text style={Styles.title}>Rejected Campaigns</Text>
          <Text style={[Styles.value, { color: "#E74C3C" }]}>08</Text>
        </View>
      </View>
      </View>

      <BitcoinCard/>
      <GraphChart/>
      <GreenGraph/>
      <CampaignCard/>

      <View>
        <Text style={{ fontSize: 16, fontWeight: "semibold", marginTop: 20 }}>Top 5 Running Campaigns</Text>
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>


      </View>


      
        </ScrollView>
     

    </View>
  )
}

export default Campaign

const Styles = {

    container:{
        flex:1,
        padding:20,
        backgroundColor:"#f0f0f0"
    },

     row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#ffffff",
    width: "48%",
    padding: 14,
    borderRadius: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#00000014",
    shadowOpacity: 0.0,
    shadowRadius: 1,
    elevation: 0.5,
  },

  title: {
    fontSize: 10,
    color: "#666",
  },

  value: {
    fontSize: 14,
    fontWeight: "bold",
  },

}