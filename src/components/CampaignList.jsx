import { View, Text,Image, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';




// const DATA = [
//   {
//     id: '1',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 50,
//     image: require("../assets/Boy2.png"),
//   },
//   {
//     id: '2',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 50,
//     image: require("../assets/boy.png"),
//   },
//   {
//     id: '3',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 50,
//     image: require("../assets/newboy.png"),
//   },
//   {
//     id: '4',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 80,
//     image: require("../assets/newboy.png"),
//   },
//   {
//     id: '5',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 82,
//     image: require("../assets/newboy.png"),
//   },
//     {
//     id: '6',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 82,
//     image: require("../assets/newboy.png"),
//   },
//     {
//     id: '7',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 82,
//     image: require("../assets/newboy.png"),
//   },
//     {
//     id: '8',
//     title: 'Awareness of ecosystem',
//     subtitle: "Join our NGO in preserving nature's balance...",
//     progress: 82,
//     image: require("../assets/newboy.png"),
//   },
// ];






const CampaignList = () => { 




const [campaigns, setCampaigns] = useState([]);

const navigation = useNavigation();













useEffect(() => {
    const unsubscribe = firestore()
    .collection('campaigns')
    .orderBy('createdAt', 'desc')
    .onSnapshot(
      snapshot => {
        const campaignList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCampaigns(campaignList);
        
      },
      error => {
        console.log('Campaign fetch error:', error);
        
      },
    );
    return () => unsubscribe();
  }, []);




  const renderCampaign = ({ item }) => {  

    const raised =  Number(item.finance?.raisedAmount || 0);
    const goal = Number(item.finance?.goalUsAmount || 0);

    const progressWidth = goal > 0 
    ? Math.min((raised / goal) * 100, 100) : 0;


    
    console.log('RAISED:', item.finance?.raisedAmount);
   



    return( 
      <TouchableOpacity style={Styles.renderCampaignCard}
      onPress={()=> {
        navigation.navigate("CampaignSingleDetails", { 
          campaignId : item.id,})

      }}>

        <Image source={{uri: item.gallery?.images?.[0]}}
        style={Styles.image} />

        <View style={Styles.content}>

          <Text style={Styles.title}>
            {item.information?.name}
          </Text>

          <Text numberOfLines={1} style={Styles.desc}>
          {item.information?.description}
          </Text>

          <View style={Styles.row}>
          <Text style={Styles.label}> Donation </Text>
          <Text style={Styles.percent} > {progressWidth.toFixed(0)}%</Text>
          </View>



          <View style={Styles.progressBar}>

            <View style={[Styles.progressFill, 
            { width: `${progressWidth}%` },
            ]}>
             
              
            </View>
            

          </View>

          <Text style={Styles.amount}>
             ₹{raised} Raised of ₹{goal}
           </Text>

        </View>

      


      </TouchableOpacity>
    )
  } 

  return (
    
    <View style={{marginTop:24, flex: 1}}>
      <Text style={Styles.heading}>Featured Campaign</Text>

      <FlatList
        data={campaigns}
        keyExtractor={item => item.id}
        renderItem={renderCampaign}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom:50}}
        ListEmptyComponent={
          <Text style={Styles.emptyText}>No campaigns available.</Text>
        }
        
      />
    </View> 

   
  );

} 

export default CampaignList

const Styles = {


 renderCampaignCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  desc: {
    fontSize: 12,
    color: '#777',
    marginVertical: 4,
  },
  
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
  },

  percent: {
    fontSize: 12,
    fontWeight: '600',
  },

 progressBar: {
  width: '100%',
  height: 5,
  backgroundColor: '#E5E5E5',
  borderRadius: 20,
  overflow: 'hidden',
  marginTop: 8,
},

progressFill: {
  height: '100%',
  backgroundColor: '#11c757',
  borderRadius: 20,
},

  heading:{
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 14,
  },

  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 20,
  },
  
  amount:{
fontSize: 11,
color: '#777',
marginTop: 5,
  }


}