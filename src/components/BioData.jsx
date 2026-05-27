import { View, Text, ActivityIndicator } from 'react-native'
import { useState, useEffect } from 'react';
import auth from "@react-native-firebase/auth";
import firestore from '@react-native-firebase/firestore';


const InfoRow = ({ label, value }) => {
  return (
    <View style={Styles.row}>
      <Text style={Styles.label}>{label}</Text>
      <Text style={Styles.value}>{value}</Text>
    </View>
  );
};



const BioData = () => {

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    const getProfile = async () => {
      try{
        const uid = auth().currentUser?.uid;

        if(!uid){
          setLoading(false);
          return;
        }

        const doc = await firestore()
        .collection('users')
        .doc(uid)
        .get();

        if(doc.exists) {
          setProfile(doc.data());
        }

      }catch (error){
        console.log('Error fetching profile:', error);
      }finally{
        setLoading(false);
      }
    };

    getProfile();

  },[]);

  if (loading){
    return <ActivityIndicator size="large" color="#0000ff" />;
  }




  return (
    <View >
    <View style={Styles.card}>
      <InfoRow label="Phone Number" value={profile?.phone || 'Not added'}  />
      <InfoRow label="Company Name" value={profile?.companyName || 'Not added'}/>
      <InfoRow label="Address" value="1200 Hope Street, Washington, DC 20005, USA" />
      <InfoRow label="Website URL" value={profile?.photoURL
 || 'Not added'} />
      <InfoRow label="Founded Year" value={profile?.foundedYear || 'Not added'}/>
      <InfoRow label="About Company" value={profile?.aboutCompany || 'Not added'}/>

    </View>
    </View>
  )
}

export default BioData

const Styles = {
    
    card: {
    paddingHorizontal:14,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginTop:18
    
  },

  row: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderTopWidth: 0.5,
    borderTopColor: '#EAEAEA',
    
  },

  label: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
    width: '35%',
  },

  value: {
    fontSize: 9,
    color: '#6B8E8E', 
    width: '60%',
    textAlign: 'left',
    
  },

 


}