import { View, Image, Text, TextInput, TouchableOpacity,ScrollView, Alert } from 'react-native'
import CheckBox from '@react-native-community/checkbox'
import React, {useState, useEffect } from 'react'
import {useNavigation} from '@react-navigation/native'
import Googie from '../assets/Googie.svg';
import Apple from '../assets/Apple.svg';
import HopeLogo from '../assets/HopeLogo.svg';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';









// GoogleSignin.configure({
//   webClientId: "77786767182-ldn6tm3sm72ovbculep59im9bnrdovhc.apps.googleusercontent.com",
// });


  const LoginScreen = () => {



  useEffect(() => {
  GoogleSignin.configure({
    webClientId: "77786767182-ldn6tm3sm72ovbculep59im9bnrdovhc.apps.googleusercontent.com",
    offlineAccess: true, 
  });
}, []);


  const [remember, setRemember] = useState(false)
  const navigation = useNavigation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")






  // const handleLogin = () => {

  //   if (email === "Admin" && password === "admin123"){
  //     navigation.navigate('Navbar');
  //   } else {
  //     Alert.alert("Invalid Credentials");
  //   }

  // }  

  
const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    await GoogleSignin.signOut();

    const userInfo = await GoogleSignin.signIn();

    const idToken = userInfo?.data?.idToken || userInfo?.idToken;

    if (!idToken) {
      throw new Error('No ID token found');
    }

    const googleCredential =
      auth.GoogleAuthProvider.credential(idToken);

    const userCredential =
      await auth().signInWithCredential(googleCredential);

    const user = userCredential.user;


    let existingUser = null;

    // 1. Check users by UID
    const donorDoc = await firestore()
      .collection('users')
      .doc(user.uid)
      .get();

    if (donorDoc.exists && donorDoc.data()) {
      existingUser = {
        id: donorDoc.id,
        role: donorDoc.data().role || 'donor',
        collectionName: 'users',
        ...donorDoc.data(),
      };
    }

    // 2. Check users by email
    if (!existingUser) {
      const ownerDoc = await firestore()
        .collection('campaignOwners')
        .doc(user.uid)
        .get();

      if (ownerDoc.exists && ownerDoc.data()) {
        existingUser = {
          id: ownerDoc.id,
          role: 'campaign_creator',
          collectionName: 'campaignOwners', 
          ...ownerDoc.data(),
        };
      }
    }

    // 3. Check campaignOwners by UID
    if (!existingUser) {
      const donorEmailSnap = await firestore()
        .collection('users')
        .where('email', '==', user.email)
        .limit(1)
        .get();

      if (!donorEmailSnap.empty) {
        const doc = donorEmailSnap.docs[0];

        existingUser = {
          id: doc.id,
          role: doc.data().role || 'donor',
          collectionName: 'users',
          ...doc.data(),
        };
      }
    }

    // 4. Check campaignOwners by email
   if (!existingUser) {
      const ownerEmailSnap = await firestore()
        .collection('campaignOwners')
        .where('email', '==', user.email)
        .limit(1)
        .get();

      if (!ownerEmailSnap.empty) {
        const doc = ownerEmailSnap.docs[0];

        existingUser = {
          id: doc.id,
          role: 'campaign_creator',
          collectionName: 'campaignOwners',
          ...doc.data(),
        };
      }
    }

    if (existingUser) {
      await AsyncStorage.setItem('user', JSON.stringify(existingUser));
      await AsyncStorage.setItem('isLoggedIn', 'true');

      if (existingUser.role === 'campaign_creator') {
        navigation.navigate('campaign');
      } else {
        navigation.navigate('Navbar');
      }
    } else {
      navigation.replace('SignupScreen', {
        uid: user.uid, 
        email: user.email || '',
        name: user.displayName || '',
        photoURL: user.photoURL || '',
        provider: 'google',
      });
    }
  } catch (error) {
    console.log('Google Sign In Error:', error);
  }
};







  

const login = () => {
  auth()
    .signInWithEmailAndPassword(email, password)
    .then(() => {
      navigation.navigate('Navbar');
    })
    .catch(error => {
      Alert.alert("Email and Password is incorrect.");
    });
};



// const [showPassword, setShowPassword] = useState(false)


  return (
    <ScrollView style={Styles.container}>

      <View style={Styles.upperContainer}>
        
        <HopeLogo height={51} width={51} style={Styles.smallLogo} />

      <View>
        <Text style={Styles.welcomeText}>Welcome to Hope!</Text>
        <Text style={Styles.secondText}>Together, we can feed someone today.</Text>
      </View>

      </View>

      <View style={Styles.loginContainer}>

        <Text style={{marginBottom:20}}>Login</Text>

        <TextInput
          placeholder="Enter Email"
          style={Styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          style={Styles.inputPass}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {/* <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
    <Image
      source={require('../assets/eye.png')}
      style={Styles.eyeIcon}
    />
  </TouchableOpacity> */}

        <View style={Styles.forgotPass}>

        <View style={Styles.checkboxContainer}>
          <CheckBox 
          value={remember}
          onValueChange={setRemember}
          tintColors={{ true: "#1E3A8A", false: "gray" }}/>

        <Text style={{color: '#212121', fontSize:14}}>Remember me</Text>
        
        </View>
        <Text style={{color: '#1E3A8A', fontSize:14}}>Forgot Password?</Text>
      </View>

      <TouchableOpacity style={Styles.continueBtn} onPress={login} >
        <Text style={{color:'#ffffff', fontSize:12, fontWeight:'bold', letterSpacing: 1}}>Login</Text>
      </TouchableOpacity>

      </View>



      <View style={Styles.containerLine}>
      
      <View style={Styles.line} />

      <Text style={Styles.text}>Or</Text>

      <View style={Styles.line} />

    </View>

    <View style={Styles.btnContainer}>

          <TouchableOpacity style={Styles.googleBtn} onPress={signInWithGoogle}>
            <Googie height={18} width={18}/>
        <Text style={{color:'#161616', fontSize:16, fontWeight:'500', letterSpacing: 1,}}>Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={Styles.googleBtn}>
            <Apple height={18} width={18}/>
        <Text style={{color:'#161616', fontSize:16, fontWeight:'500', letterSpacing: 1,}}>Apple</Text>    
      </TouchableOpacity>

     

    </View>

    <View style={{flexDirection:'row', justifyContent:'center', marginTop:30, marginBottom:20}}>
      <Text style={Styles.normalText}>New User? </Text>

      <TouchableOpacity onPress={() => navigation.navigate ('SignupScreen')}>
        <Text style={Styles.linkText}>SIGN UP HERE</Text>
      </TouchableOpacity>
    </View>



     
    </ScrollView>
  )
}

export default LoginScreen

const Styles = {

  container: {
    flex: 1,
    
  },

  upperContainer: {
    backgroundColor: '#1E3A8A',
    height:'270',
    width:'390',
    paddingTop:20,
  },

  smallLogo:{
    marginTop:40,
    marginLeft: 20,

  },

  welcomeText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
    marginLeft: 20,

  },

  secondText: {
    color: 'white',
    marginLeft: 20,
    fontSize: 14,
  },

  input:{
    height:50,
    borderColor: '#C3C3C3',
    borderWidth:0.5,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
   inputPass:{
    height:50,
    borderColor: '#C3C3C3',
    borderWidth:0.5,
    borderRadius: 5,
    paddingHorizontal: 10,
    
  },

  loginContainer: {
    padding: 20,
  },

  forgotPass: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    alignItems: 'center',
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  continueBtn:{
    height:50,
    width:320,
    backgroundColor:'#000000',
    marginTop:25,
    borderRadius:5,
    justifyContent:'center',
    margin:"auto",
    alignItems:'center',
    
    
  },

  containerLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:8,
    
  },

  line: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#dbdbdb',
    marginHorizontal:20,
  },

  text: {
    marginHorizontal: 5,
    fontSize: 16,
    color: '#505050'
  },

  googleBtn:{
    height:50,
    width:140,
    borderColor: '#D4E1FF',
    borderWidth:0.5,
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    gap:8,
    
  },

  btnContainer:{
    flexDirection:'row',
    justifyContent:'center',
    gap:20,
    marginTop:20,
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

  

}


