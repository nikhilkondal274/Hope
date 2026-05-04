import { View, Text, Image, StatusBar, TouchableOpacity, TextInput, ScrollView, Alert  } from 'react-native'
import AddPhoto from '../assets/AddPhoto.svg';
import AddMore from '../assets/AddMore.svg';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';




const CreateCampaignProfile = () => {
  const Navigation = useNavigation();


  const [userData, setUserData] = useState({
    name: '',
    email: '',
    
  });



  const [form, setForm] = useState({
    address: '',
    companyName: '',
    website: '',
    foundedYear: '',
    aboutCompany: '',
    socialHandle: '',
  });


  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth().currentUser;
        
        
       

        if (!user) {
          console.log('No logged in user');
          return;
        } 

        const userDoc = await firestore()
          .collection('users')
          .doc(user.uid)
          .get();

        if (userDoc.exists) {
          const data = userDoc.data();

          setUserData({
            
            email: data?.email || user.email || '',
            name: data?.name || user.displayName || '',
            
          });

          setForm({
            address: data?.campaignProfile?.address || '',
            companyName: data?.campaignProfile?.companyName || '',
            website: data?.campaignProfile?.website || '',
            foundedYear: data?.campaignProfile?.foundedYear || '',
            aboutCompany: data?.campaignProfile?.aboutCompany || '',
            socialHandle: data?.campaignProfile?.socialHandle || '',
          });
        }
      } catch (error) {
        console.log('Fetch User Data Error:', error);
      }
    };

    fetchUserData();
  }, []);


  const handleChange = (key, value) => {
    setForm({...form, [key]: value});
  };

  const handleSubmit = async () => {
    try {
      const user = auth().currentUser;

      if (!user) {
        Alert.alert('Error', 'User not logged in');
        return;
      }

      await firestore()
        .collection('campaignOwners')
        .doc(user.uid)
        .set(
          {
            name: userData.name,
            email: userData.email,
            

            role: 'campaign_creator',
            profileCompleted: true,

            campaignProfile: {
              address: form.address,
              companyName: form.companyName,
              website: form.website,
              foundedYear: form.foundedYear,
              aboutCompany: form.aboutCompany,
              socialHandle: form.socialHandle,
            },

            updatedAt: firestore.FieldValue.serverTimestamp(),
          },
          {merge: true},
        );

      Alert.alert('Success', 'Campaign profile updated successfully');
      Navigation.replace('Navbar2');
    } catch (error) {
      console.log('Submit Error:', error);
      Alert.alert('Error', 'Profile update failed');
    }
  };

  
   

  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      <View style={Styles.upperContainer}>

    <View style={Styles.AddCampaign}> 
                        
                

                        <Text style={{ fontSize: 16, fontWeight: 'semibold', color:'white' }}>
                          Complete your profile
                        </Text>
                        
          
          
                        <View style={Styles.bellIcon}>
                                    <Image source={require('../assets/Bell.png')} />
                                  </View>
                                  
                      </View>

                      <View style={Styles.uploadContent}>
                        <AddPhoto width={100} height={100} />

                        <TouchableOpacity style={{width:105, height:30, backgroundColor: '#ffffff', borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginTop:18}} >
                          <Text style={{color: '#1E3A8A', fontWeight: '600'}}>Upload Photo</Text>
                        </TouchableOpacity>

                      </View>
                       </View>

                       <View style={Styles.container}>
                      <ScrollView 
                      
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={Styles.content}>

                          

                        <TextInput
                          placeholder="Address"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          value={form.address}
                          onChangeText={text => handleChange('address', text)}
                        />

                        <TextInput
                          placeholder="Company Name"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          value={form.companyName}
                          onChangeText={text => handleChange('companyName', text)}
                        />

                        <TextInput
                          placeholder="Website URL"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          value={form.website}
                          onChangeText={text => handleChange('website', text)}
                        />

                        <TextInput
                          placeholder="Founded Year"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          keyboardType="numeric"
                          value={form.foundedYear}
                          onChangeText={text => handleChange('foundedYear', text)}
                        />

                        <TextInput
                          placeholder="About Company"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          value={form.aboutCompany}
                          onChangeText={text => handleChange('aboutCompany', text)}
                        />

                        <TextInput
                          placeholder="Social Handle"
                          placeholderTextColor="#8E8E8E"
                          style={Styles.input}
                          value={form.socialHandle}
                          onChangeText={text => handleChange('socialHandle', text)}
                        />

                        <View style={{flexDirection:'row',gap:6, justifyContent:"flex-end", alignItems:'center'}}>
                    <AddMore/>
                    <Text>Add More</Text>
                    </View>

                    <View style={Styles.uploadLicense}>

                     
                      <Text style={{ fontSize: 14, color: '#807f7f' }}>
                        License
                      </Text>

                      
                      <TouchableOpacity style={{
                        backgroundColor: '#1E3A8A',
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                        borderRadius: 6
                      }}>
                        <Text style={{ color: '#fff', fontSize: 14 }}>
                          Upload File
                        </Text>
                      </TouchableOpacity>

                    </View>

                    <View style={{flexDirection:'row',gap:6, justifyContent:"flex-end", alignItems:'center', marginTop:10}}>
                    <AddMore/>
                    <Text>Add More</Text>
                    </View>

                    <TouchableOpacity style={{backgroundColor:'#1E3A8A', paddingVertical:16, borderRadius:8, marginTop:30, justifyContent:'center', alignItems:'center'}}
                    onPress={handleSubmit}
                    >

                      <Text style={{color:'#fff', fontSize:16, fontWeight:'300'}}>SUBMIT YOUR PROFILE</Text>

                    </TouchableOpacity>




                      </ScrollView>
                    </View>

                    


    </View>
  )
}

export default CreateCampaignProfile

const Styles = {



      upperContainer: {
    padding:20,
    backgroundColor: '#1E3A8A',
    height:'270',
   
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

     AddCampaign: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap:52,
    paddingTop:20
  },

   bellIcon: {
    borderRadius: 50,
    borderColor: '#cacbcb',
    borderWidth: 0.5,
    height: 38,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    
    
  },
  uploadContent:{
    justifyContent:'center',
    alignItems:'center',
    paddingTop:16
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    
   
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#000',
    marginBottom: 16,
    backgroundColor: '#fff',
  },

  uploadLicense: {

    flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 10,
  padding: 12,
  marginTop: 10

  },

}