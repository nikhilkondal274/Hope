import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import BioData from '../components/BioData'
import SocialMedia from '../components/SocialMedia'
import License from '../components/License'
import React from 'react'
import BlueBell from '../assets/BlueBell.svg';
import Setting from '../assets/Setting.svg';
import { useNavigation } from '@react-navigation/native';
import EdittBtn from '../assets/EdittBtn.svg';
import auth from "@react-native-firebase/auth";



const ProfileScreen = () => {

  const user = auth().currentUser;

const navigation = useNavigation();

  return (
    <View style={Styles.container}>
                  <View style={Styles.AddCampaign}>
                          
                  <View style={{margin:"auto"}}>
                          <Text style={{ fontSize: 16, fontWeight: 'semibold', marginLeft:"88" }}>
                            Your profile
                          </Text>
                          </View>


                          <View style={{flexDirection:"row",gap:12}}>

                            <TouchableOpacity onPress={() => navigation.navigate('SettingScreen') }  style={Styles.bellIcon}>
                                      <Setting height={18} width={18} />

                                    </TouchableOpacity>



                          <TouchableOpacity style={Styles.bellIcon}>
                                      <BlueBell height={18} width={18} />
                                    </TouchableOpacity>
                        </View>

                        
                      
                        </View>

                        <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{paddingBottom:150}}
                        >

                        <View style={Styles.profileArea}>


                          

                          <View>

                            {user?.photoURL && (
                         <Image source={{ uri: user.photoURL }} style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 10, position:'relative' }} /> )}

                          <TouchableOpacity onPress={()=> navigation.navigate ('EditAbleScreen')} style={Styles.editBtn}> <EdittBtn width={12} height={12} /> </TouchableOpacity>
                          
                          
                          </View>

                          <Text style={{fontWeight:"700",fontSize:18,marginTop:10}}>{user?.displayName}</Text>
                          <Text style={{fontSize:18, fontWeight:"300", color:"#636363"}}>{user?.email}</Text>
                          

                        </View>

                        <BioData/>
                        <SocialMedia/>
                        <License/>
                       
                        
                        
                        </ScrollView>


    </View>
  )
}

export default ProfileScreen

const Styles = {
  container:{
    padding:20,
  },


  AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between"
   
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

  profileArea:{
    justifyContent:"center",
    alignItems:"center",
    marginTop:20,

  },
  editBtn:{

    position:'absolute', 
    top:5, 
    right:0,
    backgroundColor:"#fff",
    height:24,
    width:24,
    borderRadius:15,
    justifyContent:"center",
    alignItems:"center",
  },



}