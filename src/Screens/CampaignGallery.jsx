import { View, Text, TouchableOpacity, Image, ScrollView , TextInput } from 'react-native'
import StepForm from '../components/StepForm';
import React, { useState } from "react";
import ImageCard from '../components/ImageCard'
import firestore from '@react-native-firebase/firestore';



const CampaignGallery = ({navigation, route}) => {

const {campaignId} = route.params;


const [images, setImages] = useState([
  'https://picsum.photos/200',
  'https://picsum.photos/201',
  'https://picsum.photos/202',
]);







const [videos, setVideos] = useState([  
  {
  id:1,
  videoUrl:'',
  videoDescription:'',
},
]);




const addMore = () => {
  setVideos([...videos,
    {
      id: Date.now(),
      videoUrl:'',
      videoDescription:'',
    },
  ]);
};


const handleInputChange = (id, key, value) => {
  const updatedVideos = videos.map(item => 
    item.id === id
    ? {...item, [key]: value}
    : item,
  );
  setVideos(updatedVideos);
};


const deleteVideo = id => {
  const filterVideos = videos.filter(item => item.id !== id);
  setVideos(filterVideos);
}








 const saveStepTwo = async () => {
  try {
    if (!campaignId) {
      console.log('Campaign ID not found');
      return;
    }
    
    

    await firestore()
      .collection('campaigns')
      .doc(campaignId)
      .set(           
        {
          gallery: {
            images: images,
            videos: videos.map(item => ({
              videoUrl: item.videoUrl,
              videoDescription: item.videoDescription,
            })),
          },
          updatedAt: firestore.FieldValue.serverTimestamp(),
        },
        { merge: true },
      );

    console.log('Step Two Data Save Successfully');

    navigation.navigate('CampaignFinance', { campaignId });
  } catch (error) {
    console.log('Error saving step two data:', error);
  }
};
 





      const [list, setList] = useState([
    { id: 1, name: "profile-2025-12-04-abX92.jpg", selected: "banner" },
    { id: 2, name: "profile-2025-12-04-abX92.jpg", selected: "null" },
    { id: 3, name: "profile-2025-12-04-abX92.jpg", selected: "background" },
  ]);

  const handleSelect = (id, type) => {
    const updated = list.map((item) =>
      item.id === id ? { ...item, selected: type } : item
    );
    setList(updated);
  };

  const handleDelete = (id) => {
    const updated = list.filter((item) => item.id !== id);
    setList(updated);
  };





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
                  Add New Campaign
                </Text>
              </View>

                  <ScrollView 
                  contentContainerStyle={{paddingBottom:20}}
                  showsVerticalScrollIndicator={false}>

              <StepForm currentStep = {2}/>   

              <View style={Styles.uploadImage}>
                <Text style={{fontSize:17, fontWeight:"semibold"}}>Upload Image</Text>

                <View style={{borderWidth:1, borderColor:"#D4D4D4", height:250, borderRadius:8, borderStyle: "dashed", marginVertical:8, justifyContent:"center", alignItems:"center"}}>
                  <Image source={require('../assets/uploadMore.png')}/>

                  <View style={{flexDirection:"row", gap:5}}>
                  <Text style={{color:"#919191"}}>Drag an image here or</Text>  <Text style={{color:"#1E3A8A", fontWeight:"semibold"}}>upload a file</Text>
                  </View>


                </View>

                <View>
                 {list.map((item) => (
                  <ImageCard
                   key={item.id}
                  item={item}
                onSelect={handleSelect}
                onDelete={handleDelete}
                     />
                      ))}
                 </View>


              </View>



              <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:20, marginBottom:10}}>
                <Text>Add Video</Text>

                <TouchableOpacity onPress={addMore} style={Styles.MoreBtn} >
                
                            <Image source={require('../assets/AddMore.png')}/>
                            <Text style={{color:"#1E3A8A"}}>Add More</Text>
                
                          </TouchableOpacity>
              </View>

              
              
               {videos.map(item => (

          <View
            key={item.id}
            style={Styles.videoCard}>

            <Text style={Styles.label}>
              Video URL
            </Text>

            <TextInput
              style={Styles.input}
              placeholder="https://youtube.com/"
              value={item.videoUrl}
              onChangeText={text =>
                handleInputChange(
                  item.id,
                  'videoUrl',
                  text,
                )
              }
            />

            <Text style={Styles.label}>
              Video Description
            </Text>

            <TextInput
              multiline
              style={Styles.descriptionInput}
              value={item.videoDescription}
              onChangeText={text =>
                handleInputChange(
                  item.id,
                  'videoDescription',
                  text,
                )
              }
            />

            <TouchableOpacity
              style={Styles.deleteButton}
              onPress={() =>
                deleteVideo(item.id)
              }>

              <Text style={Styles.deleteText}>
                Delete
              </Text>

            </TouchableOpacity>

          </View>
        ))}







              <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:50}}>
              
                         <TouchableOpacity style={{height:55, width:55, borderColor:"#1e3a8a", borderWidth:1, borderRadius:6, justifyContent:"center", alignItems:"center"}}>
                          <Image source={require('../assets/Arrow.png')}/>
                        </TouchableOpacity>   
              
                          <TouchableOpacity
                          onPress={saveStepTwo}
                          style={{height:55, width:"255", backgroundColor:"#1e3a8a", borderRadius:6, justifyContent:"center", alignItems:"center"}}>
                          <Text style={{color:"#ffffff", fontSize:16}}>Save & Continue</Text>
                        </TouchableOpacity>
              
                        </View>

              </ScrollView>



    </View>
  )
   }


export default CampaignGallery

const Styles = {

    container:{
        flex:1,
        padding:20,
        backgroundColor:"#ffffff"
    },

     AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
  },

   MoreBtn:{
    flexDirection:"row",
    gap:6,
    alignItems:"center",
  },
   videoCard: {
    backgroundColor: '#EEF2FB',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    marginBottom: 6,
    color: '#111',
  },

  input: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 15,
    color: '#111',
  },

  descriptionInput: {
    height: 120,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingTop: 10,
    textAlignVertical: 'top',
    color: '#111',
  },

  deleteButton: {
    marginTop: 15,
    backgroundColor: '#2747A6',
    width: 80,
    height: 35,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteText: {
    color: '#fff',
    fontWeight: '600',
  },



}