import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useState } from 'react';
import firestore from '@react-native-firebase/firestore';





const DonationCard = () => {

    

const [donations, setDonations] = useState([]);


    const navigation = useNavigation();

    useEffect(()=> {
        getTopDonations();
    }, []);

    const getTopDonations = async()=>{
        try{
            const snapshot = await firestore()
        .collection('campaigns')
        .orderBy('finance.raisedAmount', 'desc')
        .limit(5)
        .get();

      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setDonations(data);
    } catch (error) {
      console.log(error);
    }
  };

   const renderDonation = ({item}) => {

    

    const isCompleted = item.status === 'Completed';

  return (
    
      <TouchableOpacity
      onPress={()=> {
        navigation.navigate("DonationDetail", { 
          campaignId : item.id,})}}
      


        style={{
          flexDirection: 'row', borderWidth: 1, borderColor: '#D9E2FF', borderRadius: 12, 
          padding: 10, marginBottom: 10, backgroundColor: '#fff', }}>
        
      <Image source={{uri: item.gallery?.images?.[2]}}
              style={Styles.image} />

        <View style={{flex: 1, justifyContent:"center" }}>
          
          <Text
            numberOfLines={1}
            style={{ fontSize: 15, fontWeight: '600', color: '#222',}}>{item.information?.name} </Text>

          <View
          
            style={{ height: 1, backgroundColor: '#E5E7EB', marginVertical: 8,}}/>

          <Text
            style={{ color: '#9CA3AF', fontSize: 12, }}>
            Amount
          </Text>

          <View
            style={{
              flexDirection: 'row', justifyContent: 'space-between'}}>
            
            <View style={{flexDirection: 'row', alignItems: 'center',}} >

              <View style={Styles.bnb}   >
  <Text
    style={{
      color: '#1E3A8A',
      fontWeight: '700',
      fontSize:13,
    }}>
    ${item.finance?.raisedAmount || 0}
  </Text>

  <Text
    style={{
      fontSize: 10,
      color: '#F59E0B',
      
    }}>
        (BNB {String(item.finance?.goalCryptoAmount || 0).trim()})
  </Text>
</View>
              
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              
              <View
              style={{
                width: 12,
                height: 12,
                borderWidth:3,
                borderColor:"#08D43F",
                borderRadius: 10,
                marginRight: 5,
                backgroundColor:
                item.status === 'active'
                  ? '#ffff'
                  : item.status === 'completed'
                  ? '#3B82F6'
                  : '#F59E0B'
              }}
            />

              <Text
                style={{
                  fontSize: 10,
                }}>
                {item.status}
              </Text>
            </View>

            
          </View>


        </View>
      </TouchableOpacity>
    );
  };


  return (
    <View style={{marginTop:10, flex:1,}}>
      
      <FlatList
        data={donations}
        renderItem={renderDonation}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        
      />
      
    </View>
  );
  

}

export default DonationCard

const Styles = {

    container:{
        marginTop:14,
        borderWidth: 0.5,
        borderColor: '#D4E1FF',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#ffffffb4',
        elevation: 0.8,
    },

    cardInfo:{
        marginLeft:10,
    },

    cardOne:{
        flexDirection:'row',
        
        
    },

     image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  
  bnb:{
    color: '#F59E0B',
     fontSize: 10,
     flexDirection:"row",
     alignItems:"center",
     gap:4,

  }
}

  
 
    
  


