import { View, StyleSheet, Text, TextInput,Switch, TouchableOpacity, ScrollView } from 'react-native';
import WelcomeHead from '../components/WelcomeHead';
import React, {useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';






  const SignupScreen = ({ route, navigation }) => {




  const [formData, setFormData] = useState({
    name: '',
    application: '',
    phone: '',
  });

  const [isEnabled, SetIsEnabled] = useState(false)
  const toggleSwitch = () => SetIsEnabled (previous => !previous)


  const handleGoogleSignupComplete = async (route, navigation, formData) => {
    try {
      const { uid, email, name, photoURL, provider } = route?.params || {};

      if (!uid || !email) {
        console.log('Missing Google user data');
        return;
      }


      const role = isCampaignCreator ? 'campaign_creator' : 'donor';

      const collectionName = role === 'campaign_creator' ? 'campaignOwners' : 'users';  

      const newUserData = {
      uid: uid || '',
      name: formData.name || name || '',
      email: email || '',
      photoURL: photoURL || '',
      provider: provider || 'google',
      application: formData.application || 'Hope',
      phone: formData.phone || '',
      role: 'user',
      createdAt: firestore.FieldValue.serverTimestamp(),
      updatedAt: firestore.FieldValue.serverTimestamp(),
};




      await firestore()
        .collection(collectionName)
        .doc(uid)
        .set(newUserData, { merge: true });

      const localUserData = {
        uid,
        name: formData.name || name || '',
        email:formData.email || email ||'',
        phone: formData.phone || '',
        photoURL: photoURL || '',
        provider: provider || 'google',
        application: formData.application || 'Hope',
        role: isCampaignCreator ? 'campaign_creator' : 'donor',
      };

      await AsyncStorage.setItem('user', JSON.stringify(localUserData));
      await AsyncStorage.setItem('isLoggedIn', 'true');

     if (role === 'campaign_creator') {
        navigation.replace('CreateCampaignProfile');
     } else {
      navigation.replace('Navbar');
     }

     } catch (error){
      console.log('Error Google Signup Completion:', error);
     }
  };

  

  const [isEnabled, SetIsEnabled] = useState(false)
  const toggleSwitch = () => SetIsEnabled (previous => !previous)


  return (
    <ScrollView style={Styles.container}>
      <WelcomeHead />

      <View style={Styles.signupContainer}>
        <Text style={{ marginBottom: 20, fontWeight: 500, fontSize: 16 }}>
          Signup
        </Text>

        <TextInput placeholder="Name" 
                value={formData.name}  onChangeText={(text) => setFormData({ ...formData, name: text }) }style={Styles.input} />


        <TextInput  placeholder="Email"
        value={formData.email}  onChangeText={(text) => setFormData({ ...formData, email: text }) }style={Styles.input}
         />


        <TextInput placeholder="Phone No."
        value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text }) }style={Styles.input} />

    <View style={{flexDirection:'row', alignItems:'center'}}>
      <Switch 
      
      trackColor={{false:'#787272', true:'#D4D4D4'}}
      thumbColor={isCampaignCreator ? '#1E3A8A' : '#d4d4d4'}
      value={isCampaignCreator}
      onValueChange={newValue => setIsCampaignCreator(newValue)}
      
      />

        <Text style={{fontSize:12}}>Do you like to join as campaign creator</Text>
      </View>

    
     


      <TouchableOpacity onPress={() => handleGoogleSignupComplete(route, navigation, formData)} style={Styles.continueBtn}>
              <Text style={{color:'#ffffff', fontSize:12, fontWeight:'bold', letterSpacing: 1, marginHorizontal:'120'}}>CONTINUE</Text>
            </TouchableOpacity>
    

      </View>

       <View style={{flexDirection:'row', justifyContent:'center', marginTop:30, marginBottom:20}}>
            <Text style={Styles.normalText}>Already Registered?  </Text>
      
            <TouchableOpacity onPress={() => navigation.navigate ('LoginScreen')}>
              <Text style={Styles.linkText}>SIGN IN</Text>
            </TouchableOpacity>
          </View>

      

      
    </ScrollView>
  );
};

export default SignupScreen;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  signupContainer: {
    margin: 20,
  },
   input:{
    height:50,
    borderColor: '#C3C3C3',
    borderWidth:0.5,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 12,
  },

    normalText:{
    fontSize:14,
    color:'#000'
  },

  linkText:{
    fontSize:14,
    fontWeight:'700',
    textDecorationLine:'underline',
    color:'#000'
  },
  continueBtn:{
    height:50,
    width:320,
    backgroundColor:'#000000',
    marginTop:25,
    borderRadius:5,
    justifyContent:'center',
    alignItem:'center',
    
    
  },
  

});
