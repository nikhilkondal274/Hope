import { View, StyleSheet, Text, TextInput,Switch, TouchableOpacity, ScrollView } from 'react-native';
import WelcomeHead from '../components/WelcomeHead';
import React, {useState} from 'react';
import Button from '../components/Button';
import { useNavigation } from '@react-navigation/native';


const SignupScreen = () => {

  const [isEnabled, SetIsEnabled] = useState(false)
  const toggleSwitch = () => SetIsEnabled (previous => !previous)
  const navigation = useNavigation()

  return (
    <ScrollView style={Styles.container}>
      <WelcomeHead />

      <View style={Styles.signupContainer}>
        <Text style={{ marginBottom: 20, fontWeight: 500, fontSize: 16 }}>
          Signup
        </Text>

        <TextInput placeholder="Name" style={Styles.input} />
        <TextInput placeholder="Email" style={Styles.input} />
        <TextInput placeholder="Phone No." style={Styles.input} />

    <View style={{flexDirection:'row', alignItems:'center'}}>
      <Switch 
      
      trackColor={{false:'#787272', true:'#D4D4D4'}}
      thumbColor={isEnabled ? '#1E3A8A' : '#d4d4d4'}
      onValueChange={toggleSwitch}
      value={isEnabled}
      />

        <Text style={{fontSize:12}}>Do you like to join as campaign creator</Text>
      </View>

    
      <Button/>
    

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
  }
  

});
