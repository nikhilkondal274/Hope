import { View, Text, TouchableOpacity, Image, Switch } from 'react-native'
import HopeBell from '../assets/HopeBell.svg';
import SideArrow from '../assets/SideArrow.svg';
import { useNavigation } from '@react-navigation/native';
import React, {useState} from 'react'
import Logout from '../assets/Logout.svg';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';







const SettingScreen = () => {

const navigation = useNavigation();
const [enabled, setEnabled] = useState(false);



  const handleLogout = async () => {
  try {
    if (auth().currentUser) {
      await auth().signOut();
    }

    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (err) {
      console.log('Google SignOut Error:', err);
    }

    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('isLoggedIn');

    navigation.replace('LoginScreen');
  } catch (error) {
    console.log('Logout Error:', error);
  }
};


  
  return (
    <View style={Styles.Container}>
      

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
                            Account Settings
                          </Text>
            
            
                          <View style={Styles.bellIcon}>
                                      <HopeBell  />
                                      
                                    </View>
                        </View>

                            <View style={{marginTop:24}}>
                        <Text>Security</Text>
                        <View  style={{ borderWidth:0.8, borderColor:"#DCE1F2", marginTop:8}} />    

                      </View>  



                        <View style={Styles.settingItem} >
                          <View>
                          <Text style={{color:"#1E3A8A"}}>Change Password</Text>
                          <Text style={{ color: '#636363' , fontSize:11}}>Update your password to keep your account secure.</Text>
                          </View>

                          <View>
                          <SideArrow/>
                          </View>
                        </View>

                         <View style={Styles.settingItems} >
                          <View>
                          <Text style={{color:"#1E3A8A"}}>2-Step Verifications</Text>
                          <Text style={{ color: '#636363' , fontSize:11}}>Add an additional layer of security to your account 
                          during login.</Text>
                          </View>

                          <View>
                          <Switch
                              value={enabled}
                               onValueChange={setEnabled}
                               trackColor={{ false: '#D1D5DB', true: '#1E3A8A' }}
                              thumbColor="#FFFFFF"
                               />
                          </View>
                        </View>


                       <View style={{marginTop:10}}>
                        <Text>Actions</Text>
                        <View  style={{ borderWidth:0.8, borderColor:"#DCE1F2", marginTop:8}} />    

                      </View>     




                        <View style={Styles.settingItem} >
                          <View style={{flexShrink:1}}>
                          <Text style={{color:"#1b1b1b", fontWeight:"600", fontSize:15}}>Log out of all devices</Text>
                          <Text style={{ color: '#636363' , fontSize:11, paddingRight:10}}>Log out of all other active sessions on other devices besides this one.</Text>
                          </View>

                          <View>
                          <Text style={{color:"#1E3A8A"}} >Log out</Text>
                          </View>
                        </View>

                        <View style={Styles.settingItem} >
                          <View style={{flexShrink:1}}>
                          <Text style={{color:"#E14042"}}>Delete my account</Text>
                          <Text style={{ color: '#636363' , fontSize:11, paddingRight:30}}>Permanently delete the account and remove access form all workspaces.</Text>
                          </View>

                          <View>
                          <Text style={{color:"#E14042"}}>Delete</Text>
                          </View>
                        </View>

                        <TouchableOpacity   onPress={()=> handleLogout (navigation)}
                        
                        style={{borderColor:"#FD4755", borderWidth:0.8, borderRadius:5, padding:14, marginTop:20, flexDirection:"row", justifyContent:"center", alignItems:"center", gap:6}}>
                          <Text style={{color:"#FD4755"}}>  Log Out</Text> <Logout width={14} height={14} />
                        </TouchableOpacity>

      
    </View>
  )
}

export default SettingScreen

const Styles = {
    Container:{
        padding:20,
    },

          AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between",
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

  settingItem:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingVertical:10,
  },
   settingItems:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingVertical:10,
    marginTop:4
  },

}











