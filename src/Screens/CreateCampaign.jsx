import { View, Text,  TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView, } from 'react-native'
import React from 'react'
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';



const CreateCampaign = () => {

    const [form, setForm] = useState({
        title:'',
        description:'',
        targetAmount:'',
        image:'',
    });

    const handleChange = (key, value) => {
        setForm({...form, [key]: value});
    };

    const addCampaign = async () => {
        try{
            const user = auth().currentUser;

            if(!user) {
                Alert.alert('Error', 'You must be logged in to create a campaign');
                return;
            }
            if(!form.title || !form.description || !form.targetAmount) {
                Alert.alert('Error', 'Please fill all the fields');
                return;
            }

            await firestore().collection('campaigns').add({
                title: form.title,
                description: form.description,
                targetAmount: form.targetAmount,
                image: form.image,
                status: 'active',
                createdBy: user.uid,
                createdAt: firestore.FieldValue.serverTimestamp(),
            });

            Alert.alert('success', 'Campaign created successfully');
            setForm({
                title:'',
                description:'',
                targetAmount:'',
                image:'',
            });
            navigation?.navigate('HomeScreen');
        }catch(error){
            console.log('Add Campaign Error:', error);
            Alert.alert('Error', 'Campaign creation failed. Please try again.');
        }
        
    };






  return (
    <ScrollView contentContainerStyle={Styles.container}>
      <Text style={Styles.heading}>Create Campaign</Text>

      <TextInput
        placeholder="Campaign Title"
        style={Styles.input}
        value={form.title}
        onChangeText={text => handleChange('title', text)}
      />

      <TextInput
        placeholder="Campaign Description"
        style={[Styles.input, Styles.textArea]}
        multiline
        value={form.description}
        onChangeText={text => handleChange('description', text)}
      />

      <TextInput
        placeholder="Target Amount"
        style={Styles.input}
        keyboardType="numeric"
        value={form.targetAmount}
        onChangeText={text => handleChange('targetAmount', text)}
      />

      <TextInput
        placeholder="Image URL"
        style={Styles.input}
        value={form.image}
        onChangeText={text => handleChange('image', text)}
      />

      <TouchableOpacity style={Styles.button} onPress={addCampaign}>
        <Text style={styles.buttonText}>CREATE CAMPAIGN</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

export default CreateCampaign

const Styles = {

    container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#111',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    color: '#111',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

}