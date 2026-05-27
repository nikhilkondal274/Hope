import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import StepForm from '../components/StepForm';
import CurrencySelector from '../components/CurrencySelector'
import CheckBox from '@react-native-community/checkbox';
import BottomButton from '../components/BottomButton';
import firestore from '@react-native-firebase/firestore';







  const CampaignFinance = ({ route }) => {   []

    const BTC_RATE = 111647.50;

    const handleBtcChange = value => {
      const btcValue = parseFloat(value) || 0;
      const usdValue = btcValue*BTC_RATE;

      setForm({
        ...form,
        goalCryptoAmount: value,
        goalUsAmount: usdValue.toFixed(2),
      });
    };

    const handleUsdChange = value => {
      const usdValue = parseFloat(value) ||0;
      const btcValue = usdValue / BTC_RATE;

      setForm({
        ...form,
        goalUsAmount: value,
        goalCryptoAmount: btcValue.toFixed(6),
      });
      
    };
    

     



  const [form, setForm] = useState({
  currency: '',
  goalCryptoAmount: '',
  goalUsAmount: '',
  startDate: '',
  endDate: '',
  walletAddress: '',
  publishAutomatically: false,
  
});



const handleChange = (key, value) => {
  setForm({
    ...form,
    [key]: value,
  });
};




  const saveStepThree = async  () => {
    try{
      
      const { campaignId } = route.params;
      if (!campaignId) {
        console.log('campaign Id not found');
        return;
      }

      await firestore()
      .collection('campaigns')
      .doc(campaignId)
      .set({
        finance:{
          
          currency: form.currency,
          goalCryptoAmount: form.goalCryptoAmount,
          goalUsAmount: form.goalUsAmount,
          startDate: form.startDate,
          endDate: form.endDate,
          walletAddress: form.walletAddress,
          publishAutomatically: form.publishAutomatically,
          raisedAmount: 10,
        },

        status: 'active',
        completedStep:3,

        updatedAt: firestore.FieldValue.serverTimestamp(),
      },
      {merge:true},
    );

    console.log('campaign steps completed successfully');


    Navigation.navigate('CampaignDetail', { campaignId: campaignId });

      }catch(error){
        console.log('Error saving step three data:', error);
      }
      
    
  };


  const Navigation = useNavigation();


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
          Add New Campaign
        </Text>
      </View>
          <ScrollView showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom:40}}> 
            
      <StepForm currentStep={3}/>

      <View style={{backgroundColor:"#FFF6BE", borderRadius:6, padding:10, flexDirection:"row", gap:6}}>

        <Image style={{height:32, width:32}} source={require('../assets/caution.png')} />

        <View style={{flex:1}} >

          <Text style={{fontSize:13, fontWeight:"700"}}>Lorem Ipsum Generator for Cryptocurrency Payment Gateways</Text>
          <Text
          style={{ fontSize: 12, marginTop: 5, flexShrink: 1 }} >The integration of Lorem Ipsum generators for cryptocurrency payment gateways serves several key functions during the early stages of website or app development lorem10</Text>

        </View>

      </View>

      <View style={Styles.currency}>
        <Text style={{fontSize:14, fontWeight:600}}>Choose Currency</Text>
      </View>

      <CurrencySelector/>

      <View style={{flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginTop:10}}>
          <Text >Goal</Text>
          <View style={{flexDirection:"row", gap:4}}>
          <Text style={{fontSize:10, textDecorationLine:"underline"}} >1 BTC @ Exchange rate of  USD 1,11,647.50</Text>
          <Image source={require('../assets/Sharee.png')}/>
          </View>
      </View>



      <View style={Styles.currencyChanger}>
        <TextInput
        placeholder="BTC  10000"
        value={form.goalCryptoAmount}
        onChangeText={handleBtcChange}
        keyboardType="numeric"
        style={{width:140,height:40, borderWidth:1,borderColor:"#C3C3C3", borderRadius:5,paddingHorizontal:12}}
        />

       <TouchableOpacity> <Image source={require('../assets/Switch.png')}/></TouchableOpacity>

        <TextInput
        placeholder="USD  65000"
        value={form.goalUsAmount}
        onChangeText={handleUsdChange}
        keyboardType="numeric"
        style={{width:140,height:40, borderWidth:1,borderColor:"#C3C3C3", borderRadius:5,paddingHorizontal:12}}
        />

      </View>



      <View style={Styles.ServiceFee}>
        
        <View style={Styles.row}>
        <View>
          <Text style={Styles.title}>0.05% Platform Service Fee</Text>
          <Text style={Styles.subtitle}>
            This fee is fixed for the life of the campaign
          </Text>
        </View>

        <View style={Styles.right}>
          <Text style={Styles.amount}>BTC 5</Text>
          <Text style={Styles.usd}>USD 556310.50</Text>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={Styles.rowt}>
        <View>
          <Text style={{fontSize:9.5, fontWeight:"600"}}>
            The collected donation amount after service fees
          </Text>
        </View>

        <View style={Styles.right}>
          <Text style={Styles.amount}>BTC 9995</Text>
          <Text style={Styles.usd}>USD 1112064689.50</Text>
        </View>
      </View>

        </View>

         <View style={Styles.currencyChange}>


          <View>
          <Text>Start Date</Text>

        <View style={{flexDirection:"row", alignItems:"center", width:154,height:40, borderWidth:1,borderColor:"#C3C3C3", borderRadius:5,paddingHorizontal:12}}>
          <Image source={require('../assets/Calendr.png')} style={{height:18, width:18}}/>


          <TextInput placeholder=" Select Date"
          value={form.startDate}
          keyboardType="number-pad"
          onChangeText={text => handleChange('startDate', text)}
          />

        </View>
        </View>

          <View>
          <Text>End Date</Text>
        <View style={{flexDirection:"row", alignItems:"center", width:154,height:40, borderWidth:1,borderColor:"#c3c3c3", borderRadius:5,paddingHorizontal:12}}>
          <Image source={require('../assets/Calendr.png')} style={{height:18, width:18}}/>

          <TextInput placeholder=" Select Date"
          value={form.endDate}
          keyboardType="number-pad"
          onChangeText={text => handleChange('endDate', text)}
          />

        </View>
        </View>
        

        </View>

        <TouchableOpacity style={Styles.BorderBtn}>
          <Text style={{color:"#1E3A8A", fontWeight:700}}>Connect  wallet</Text>
          </TouchableOpacity>

          <View style={Styles.CheckBoxContainer}>

            <CheckBox
            value={form.publishAutomatically}
            onValueChange={
              value => handleChange('publishAutomatically', value)
            }
            tintColors={{ true: "#1E3A8A", false: "gray" }}
            

            
            />
            <Text style={{fontSize:12}} >Publish campaign automatically when approved</Text>

          </View>

          <BottomButton onpress={saveStepThree}/>




          </ScrollView>
    </View>

  );
};

export default CampaignFinance;

const Styles = {
  container: {
    flex: 1,
    padding: 20,
  },
  AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
  },

currency:{
    marginTop:18,
},
currencyChanger:{
  flexDirection:"row",
  alignItems:"center",
  justifyContent:"space-between",
  marginTop:14
  
},

ServiceFee:{
  backgroundColor:"#E3EBFF",
  flexShrink:1,
  padding:10,
  marginTop:14,
  borderRadius:5
  
},

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom:12
    
  },
   rowt: {
    flexDirection: "row",
    justifyContent: "space-between",
    
  },

  title: {
    fontSize: 12,
    fontWeight: "700",
    color: "#000",
  },

  subtitle: {
    fontSize: 10,
    color: "#333",
    marginTop: 4,
  },

  right: {
    alignItems: "flex-end",
  },

  amount: {
    fontSize: 10,
    fontWeight: "700",
    color: "#000",
  },

  usd: {
    fontSize: 10  ,
    fontWeight: "700",
    marginTop: 4,
    color: "#000",
  },

  currencyChange:{
  
  flexDirection:"row",
  justifyContent:"space-between",
  marginTop:14
  
},

BorderBtn:{
  borderColor:"#1E3A8A",
  borderWidth:1,
  justifyContent:"center",
  alignItems:"center",
  height:55,
  borderRadius:6,
  marginTop:30,

},
CheckBoxContainer:{
  flexDirection:"row",
  alignItems:"center",
  marginLeft:-6,
  marginTop:5
}




};
