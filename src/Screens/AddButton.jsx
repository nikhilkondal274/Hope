import { View, Text, Image, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import StepForm from '../components/StepForm';
import {useState} from 'react';
import { useNavigation } from '@react-navigation/native';
import Fbb from '../assets/Fbb.svg';
import Twitterx from '../assets/Twitterx.svg';
import Yttt from '../assets/Yttt.svg';
import Mail from '../assets/Mail.svg';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';







const AddButton = () => {
const Navigation = useNavigation();

const [form, setForm] = useState({
  name:'',
  description:'',
  socialLinks:'',
})



const saveStepOne = async () => {
  try {
    const user = auth().currentUser;

    if (!user) {
      console.log('No user is currently signed in.');
      return;
    }

    const campaignRef = firestore()
      .collection('campaigns')
      .doc();

    await campaignRef.set({
      ownerId: user.uid,

      information: {
        name: form?.name || '',
        description: form?.description || '',
        socialLinks: (form?.socialLinks || []).map(item => ({
          icon: item?.icon || '',
          url: item?.url || '',
        })),
      },

      status: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
                                                                                               
    
 
    

    console.log('Step one Data Save Successfully');

    Navigation.navigate('CampaignGallery', {
      campaignId: campaignRef.id,
    });
  } catch (error) {
    console.log('Error saving step one data:', error);
  }
};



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

      <ScrollView contentContainerStyle={{
          
          paddingBottom: 100, // for navbar space
        }}
        showsVerticalScrollIndicator={false}>

      <View style={Styles.stepForm}>
        <StepForm />

        <View style={Styles.infoArea}>
          <Text>Name</Text>
          <TextInput
            placeholder="Campaign Test Title"
            value={form.name}
            onChangeText={(text) => setForm({...form, name: text})}
            style={{
              width: '100%',
              height: 54,
              borderColor: '#C3C3C3',
              borderWidth: 1,
              borderRadius: 5,
              paddingHorizontal: 10,
              marginTop: 5,
            }}
          />

          <View style={{ marginTop: 14 }}>
            <Text>Campaign Description</Text>
            <TextInput
              placeholder=" Enter Here"
              multiline={true}
              textAlignVertical="top"
              value={form.description}
              onChangeText={(text) => setForm({...form, description: text})}
              style={{
                width: '100%',
                height: 152,
                borderColor: '#C3C3C3',
                borderWidth: 1,
                borderRadius: 5,
                paddingHorizontal: 10,
                marginTop: 5,
              }}
            />
          </View>
        </View>

        <View style={Styles.SocialLink}>
          <Text>Social links</Text>

          <View style={Styles.row}>
            <Text style={Styles.icon}>
              <Fbb  height={18} width={18} />
            </Text>
            <TextInput
              placeholder="https://www.facebook.com/"
              style={Styles.input}
            />
            <Text style={Styles.delete}>
              <Image source={require('../assets/delete.png')} />{' '}
            </Text>
          </View>

          <View style={Styles.row}>
            <Text style={Styles.icon}>
              <Twitterx height={18} width={18}/>
            </Text>
            <TextInput
              placeholder="https://twitter.com/"
              style={Styles.input}
            />
            <Text style={Styles.delete}>
              <Image source={require('../assets/delete.png')} />{' '}
            </Text>
          </View>

          <View style={Styles.row}>
            <Text style={Styles.icon}>
              <Yttt height={18} width={18} />
            </Text>
            <TextInput
              placeholder="https://www.youtube.com/"
              style={Styles.input}
            />
            <Text style={Styles.delete}>
              <Image source={require('../assets/delete.png')} /> 
            </Text>
          </View>

          <View style={Styles.row}>
            <Text style={Styles.icon}>
              <Mail height={18} width={18}/>
            </Text>
            <TextInput
              placeholder="https://www.youtube.com/"
              style={Styles.input}
            />
            <Text style={Styles.delete}>
              <Image source={require('../assets/delete.png')} /> 
            </Text>
          </View>

          <View style={Styles.AddMore}>
            <View style={Styles.Box}><Image source={require('../assets/Newimg.png')}/>
            </View>

            <TextInput
              placeholder="Enter your url..."
              style={Styles.inputOne}
            />

            <Text style={Styles.deleteOne}>
              <Image source={require('../assets/delete.png')} /> 
            </Text>

          </View>

          <TouchableOpacity style={Styles.MoreBtn}>

            <Image source={require('../assets/AddMore.png')}/>
            <Text style={{color:"#1E3A8A"}}>Add More</Text>

          </TouchableOpacity>


          <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:50}}>

           <TouchableOpacity style={{height:55, width:55, borderColor:"#1e3a8a", borderWidth:1, borderRadius:6, justifyContent:"center", alignItems:"center"}}>
            <Image source={require('../assets/Arrow.png')}/>
          </TouchableOpacity>   

            <TouchableOpacity
            onPress={saveStepOne}
            style={{height:55, width:"255", backgroundColor:"#1e3a8a", borderRadius:6, justifyContent:"center", alignItems:"center"}}>
            <Text style={{color:"#ffffff", fontSize:16}}>Save & Continue</Text>
          </TouchableOpacity>

          </View>


        </View>
      </View>

      </ScrollView>

    
    </View>
  );
};

export default AddButton;

const Styles = {
  container: {
    flex: 1,
    padding: 20,
    backgroundColor:"#ffffff"
    
  },

  AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    
    marginTop: 16,
  },

  icon: {
    fontSize: 20,
    width: 30,
  },

  input: {
    width: 250,
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 14,
    marginHorizontal: 2,
  },

  delete: {
    color: 'red',
    fontSize: 18,
    marginLeft: 20,
  },

  deleteOne:{
    color: 'red',
    fontSize: 18,
    marginLeft: 12,
  },



  SocialLink:{
    marginTop:20
  },

  Box:{
    height:34,
    width:34,
    backgroundColor:"#dedcdc",
    borderRadius:3,
    justifyContent:"center",
    alignItems:"center",
    
  },

    inputOne: {
    width: 230,
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 14,
    marginHorizontal: 9,
    fontSize:13,
  
  },

  AddMore:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#ffffff",
    height:50,
    marginVertical:12,
    borderRadius:6,
    
  },
  MoreBtn:{
    flexDirection:"row",
    gap:6,
    alignItems:"center",
    justifyContent:'flex-end'
    
  }


};
