  import { View, Text, Image, TouchableOpacity, TextInput, onlyProgress } from 'react-native';
  import CheckBox from '@react-native-community/checkbox';
  import ReShare from '../assets/ReShare.svg';
  import Bttcc from '../assets/Bttcc.svg';
  import Dollar from '../assets/Dollar.svg';
  import Donate from '../assets/Donate.svg';
  import React, { useState } from 'react';
  import { Shadow } from "react-native-shadow-2";
  import { useNavigation } from '@react-navigation/native';
  import firestore from '@react-native-firebase/firestore'



  

  const DonationPayCard = ({ item , route}) => {


    const navigation = useNavigation();
    

    const finance = item?.finance || {};

    const raised = Number(finance.raisedAmount || 0);
    const goal = Number(finance.goalUsAmount || 0);

    const progressWidth =

    goal > 0 ? Math.min((raised / goal) * 100, 100) : 0;





    const [form, setForm] = useState ({
      goalCryptoAmount:"",
      goalUsAmount:"",
      publishAutomatically: false,
    })

    const handleChange = (key, value) =>{
      setForm({
        ...form,
        [key]: value,
      });
    };


    const BTC_Rate = 111647.50;

    const handleBtcRate = value => {
      const btcValue = parseFloat(value) || 0;
      const usdValue = btcValue*BTC_Rate;

      setForm({
        ...form,
        goalCryptoAmount: value,
        goalUsAmount:usdValue.toFixed(2),
      });
    }

    const handleUsdRate = value => {
      const usdValue = parseFloat(value) || 0;
      const btcValue = usdValue / BTC_Rate;

      setForm({
        ...form,
        goalUsAmount: value,
        goalCryptoAmount: btcValue.toFixed(6),
        
      });
      }


      const saveDonation = async () => {
        try{
          const {campaignId} = route.params;
          if(!campaignId){
            console.log('campaign Id not found');
            return;
          }

          await firestore()
          .collection('donations')
          .doc(campaignId)
          .set({
            finance:{
              goalCryptoAmount: form.goalCryptoAmount,
              goalUsAmount: form.goalUsAmount,
              publishAutomatically: form.publishAutomatically,
              raisedAmount:50,
            },
            status: 'active',
            updatedAt: firestore.FieldValue.serverTimestamp(),
          },
          {merge:true},
        );

          console.log("Donation Done SuccessFully");

          navigation.navigate('DonationDone', { campaignId: campaignId });
      
        }catch(error){
          console.log('Error. "Donation Failed"')
        }
      };


    

    return (

      <Shadow distance={10} 
      startColor="rgba(0,0,0,0.08)" 
      offset={[19,2]} 
      corners={true}>

      <View style={Styles.container}>
        <View style={Styles.DonationCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#0a0a0a', fontSize: 14 }}>Donation</Text>
            <Text style={Styles.percent}>{progressWidth.toFixed(0)}%</Text>
          </View>

          <View style={Styles.progressBar}>
            <View style={[Styles.progressFill, { width: `${progressWidth}%` }]} />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            <Text style={{ color: '#0a0a0a', fontSize: 10 }}>
              Raised: {finance.currency || 'BTC'} {raised}
            </Text>

            <Text style={{ color: '#080808', fontSize: 10 }}>
              Goal: {finance.currency || 'BTC'} {goal}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', marginTop: 4, paddingBottom: 6 }}>
            <Text style={{ fontSize: 11, fontWeight: 'bold' }}>Transaction Hash:</Text>
            <Text style={{ fontSize: 11, color: '#1E3A8A' }}>
              0x7d2a62b4abd5b63ac467c3262423d9f
            </Text>
          </View>
        </View>

        {!onlyProgress && (
          <View style={Styles.makeDonation}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
              <Text>Make a Donation</Text>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Bttcc width={18} height={18} />
                <Text>Bitcoin (BTC)</Text>
              </View>
            </View>




            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <View style={Styles.cryptoInput}>
                <Bttcc width={18} height={18} />

                <TextInput 
                placeholder="0.0000"
                value={form.goalCryptoAmount}
                onChangeText={handleBtcRate}
                keyboardType='numeric'
                />
                
              </View>

              <ReShare width={18} height={18} />

              <View style={Styles.usdInput}>
                <Dollar width={16} height={16} />


                <TextInput 
                placeholder="0.00"
                value={form.goalUsAmount}
                onChangeText={handleUsdRate}
                keyboardType='numeric'
                
                />

              </View>
            </View>




            <View style={Styles.checkboxContainer}>

              <CheckBox
                value={form.publishAutomatically}
                onValueChange={value => handleChange('publishAutomatically', value)}
                tintColors={{ true: '#1E3A8A', false: 'gray' }} />

              <Text style={{ color: '#212121', fontSize: 11, flexShrink: 1 }}>
                Yes, I want to see how I’m helping to provide food for children, families and communities in need. Send me occasional updates.
              </Text>
            </View>

            <TouchableOpacity
              onPress={saveDonation}
              style={Styles.donationBtn}
              >
              <Donate width={24} height={24} />
              <Text>Donate Now</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      </Shadow>
    );
  };

  export default DonationPayCard;

  const Styles = {

    container: {
  

  // shadowColor: '#00000044',
  // shadowOffset: {
  //   width: 0,
  //   height: 2,
  // },
  // shadowOpacity: 0.04,
  // shadowRadius: 24,

  // elevation:28,
},


    DonationCard: {
      left: 20,
      backgroundColor: '#D4E1FF',
      paddingHorizontal: 10,
      paddingVertical: 4,
      width: 320,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      height: 86,
      zIndex: 10,
    },


    makeDonation: {
      backgroundColor: '#ffffff',
      paddingHorizontal: 10,
      paddingVertical: 4,
      width: 320,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      height: 220,
      left: 20,
    },

    progressBar: {
      height: 5,
      backgroundColor: '#ffffff',
      borderRadius: 5,
      marginTop: 4,
      flexDirection: 'row',
    },

    progressFill: {
      height: 5,
      backgroundColor: '#11c757',
      borderRadius: 5,
    },

    checkboxContainer: {
      flexDirection: 'row',
      marginTop: 10,
    },

    cryptoInput: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderColor: '#BFBFBF',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 10,
      width: 140,
    },

    usdInput: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: '#d4e1ff4c',
      borderColor: '#d4e1ff92',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 10,
      width: 120,
    },

    donationBtn: {
      flexDirection: 'row',
      gap: 8,
      backgroundColor: '#FECB01',
      height: 55,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 14,
    },

    percent: {
      fontSize: 14,
      fontWeight: '600',
      color: '#111',
    },
  };