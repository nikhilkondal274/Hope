import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import HopeBell from '../assets/HopeBell.svg';
import IconTwo from '../assets/IconTwo.svg';
import Fbb from '../assets/Fbb.svg';
import Cancel from '../assets/Cancel.svg';
import Twitterx from '../assets/Twitterx.svg';
import Yttt from '../assets/Yttt.svg';
import AddMore from '../assets/AddMore.svg';
import NewPdf from '../assets/NewPdf.svg';
import auth from "@react-native-firebase/auth";










const EditAbleScreen = () => {


const user = auth().currentUser;
const navigation = useNavigation();




  return (
    <View style={Styles.container}>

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
                      Edit Profile
                    </Text>
      

      
                    <View style={Styles.bellIcon}>
                                <HopeBell  />
                                
                              </View>
                  </View>

                  <View style={Styles.profileArea}>

                    {user?.photoURL && (
                                             <Image source={{ uri: user.photoURL }} style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 10 }} /> )}
                    <TouchableOpacity style={{ position:'absolute', width:40, height:40, justifyContent:"center", alignItems:"center"}} >
                    <IconTwo width={50} height={50} />
                      </TouchableOpacity>
                  </View>

                  <View style={Styles.uploadBtn}>
                    <TouchableOpacity style={{backgroundColor:"#1E3A8A", width:110,  height:30, borderRadius:25, justifyContent:"center", alignItems:"center"}}>
                      <Text style={{color:"white", fontSize:13}}>Remove Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={{borderColor:"#1E3A8A", borderWidth:1,  width:110,  height:30, borderRadius:25, justifyContent:"center", alignItems:"center"}}>
                      <Text style={{color:"#1E3A8A", fontSize:13}}>Upload Photo</Text>
                        </TouchableOpacity>


                  </View>


                  <ScrollView 
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{paddingBottom:20}}
                  style={Styles.BioDetails}>

                    <View style={{marginTop:20}}>
                      <Text>Name</Text>
                      <TextInput placeholder="Emulo David" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>Email</Text>
                      <TextInput placeholder="emulo.david@gmail.com" style={{borderWidth:0.5, borderColor:"#C3C3C3", backgroundColor:"#e3e3e3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>Phone Number</Text>
                      <TextInput placeholder="+1 (987) 652 325" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>Company Name</Text>
                      <TextInput placeholder="Food Care Official" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>Website URL</Text>
                      <TextInput placeholder="www.foodcareofficial.com" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                     <View style={{marginTop:20}}>
                      <Text>Founded Year</Text>
                      <TextInput placeholder="2006" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>Address</Text>
                      <TextInput placeholder="1200 Hope Street, Washington, DC 20005, USA" style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:50, borderRadius:5, marginTop:5}} />
                    </View>

                    <View style={{marginTop:20}}>
                      <Text>About Company</Text>
                      <TextInput placeholder="A food campaign company works to fight hunger by organizing donation drives, fundraising events, and community programs to provide meals to people in need. They partner with donors, volunteers, and local organizations to distribute food, raise awareness about hunger issues, and ensure that vulnerable communities receive consistent support."
                      multiline={true}
                       style={{borderWidth:0.5, borderColor:"#C3C3C3", paddingHorizontal:16, height:140, borderRadius:5, marginTop:5,  textAlignVertical: 'top', fontSize: 13 }} />
                    </View>

                    <View style={{marginTop:24}}>

                      <View style={{flexDirection:'row', justifyContent:"space-between", alignItems:"center"}}>
                        <Text>Social media account</Text>
                        <View style={{flexDirection:'row',gap:6,  alignItems:"center"}}>
                          <AddMore/>
                          <Text>Add More</Text>
                        </View>
                        </View>
                      

                      <View style={Styles.faceBook}>
                        <View style={{flexDirection:'row', alignItems:"center", gap:8}}>
                        <Fbb/>
                        <Text style={{fontSize:12}}>https://www.facebook.com/FoodCareOfficial</Text>
                        </View>
                        <Cancel/>
                      </View>

                      <View style={Styles.faceBook}>
                        <View style={{flexDirection:'row', alignItems:"center", gap:8}}>
                        <Twitterx/>
                        <Text style={{fontSize:12}}>https://x.com/FoodCare_Official</Text>
                        </View>
                        <Cancel/>
                      </View>

                      <View style={Styles.faceBook}>
                        <View style={{flexDirection:'row', alignItems:"center", gap:8}}>
                        <Yttt/>
                        <Text style={{fontSize:12}}>https://www.youtube.com/@FoodCareChannel</Text>
                        </View>
                        <Cancel/>
                      </View>

                    </View>

                    <View style={{marginTop:24}}>

                      <View style={{flexDirection:'row', justifyContent:"space-between", alignItems:"center"}}>
                        <Text>License’s</Text>
                        <View style={{flexDirection:'row',gap:6,  alignItems:"center"}}>
                          <AddMore/>
                          <Text>Add More</Text>
                        </View>
                        </View>
                      

                      <View style={Styles.faceBook}>
                        <View style={{flexDirection:'row', alignItems:"center", gap:8}}>
                        <NewPdf width={20} height={20} />
                        <Text style={{fontSize:12}}>Food_License_Document.pdf</Text>
                        </View>
                        <Cancel/>
                      </View>

                      <View style={Styles.faceBook}>
                        <View style={{flexDirection:'row', alignItems:"center", gap:8}}>
                        <NewPdf width={20} height={20} />
                        <Text style={{fontSize:12}}>Food_License_Document.pdf</Text>
                        </View>
                        <Cancel/>
                      </View>

                      

                    </View>

                    <TouchableOpacity style={{backgroundColor:"#1E3A8A", width:"100%",  height:50, borderRadius:5, justifyContent:"center", alignItems:"center", marginTop:40}}>
                      <Text style={{color:"white", fontSize:16}}>Save Changes</Text>
                        </TouchableOpacity>

                      


                  </ScrollView>

                  
                  
    </View>
  )
}



export default EditAbleScreen

const Styles = {

    container: {
      flex: 1,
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

  profileArea:{
    justifyContent:"center",
    alignItems:"center",
    marginTop:20,
    
  },

  uploadBtn:{
    flexDirection:'row',
    justifyContent:"center",
    gap:16,
    marginTop:20,
    marginBottom:10,
  },
  faceBook:{
    flexDirection:'row',
    justifyContent:"space-between",
    alignItems:"center",
    borderColor:"#D1D7E6",
    borderWidth:0.5,
    borderRadius:5,
    paddingHorizontal:16,
    height:30,
    marginTop:10,
  }

}