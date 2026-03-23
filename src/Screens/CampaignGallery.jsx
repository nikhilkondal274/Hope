import { View, Text, TouchableOpacity, Image, ScrollView , TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import StepForm from '../components/StepForm';
import React, { useState } from "react";
import ImageCard from '../components/ImageCard'



const CampaignGallery = () => {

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


const Navigation = useNavigation();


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

              <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:10}}>
                <Text>Add Video</Text>

                <TouchableOpacity style={Styles.MoreBtn}>
                
                            <Image source={require('../assets/AddMore.png')}/>
                            <Text style={{color:"#1E3A8A"}}>Add More</Text>
                
                          </TouchableOpacity>
              </View>

              <View style={{backgroundColor:"#EDF2FF", height:250, padding:10, borderRadius:5, marginTop:12}}>

                      <Text>Video URL</Text>
                      <TextInput placeholder="Enter Url"
                      style={{backgroundColor:"#ffffff",height:50, paddingHorizontal:12, borderRadius:4, marginTop:5, borderColor:"#C3C3C3", borderWidth:0.5}}
                      />
                      <Text style={{marginTop:8}}>Video Description</Text>
                      <TextInput placeholder="Enter Url"
                      multiline={true}
                    textAlignVertical="top"
                      style={{backgroundColor:"#ffffff",height:76, paddingHorizontal:12, borderRadius:4, marginTop:5, borderColor:"#C3C3C3", borderWidth:0.5, }}
                      />


                      <TouchableOpacity style={{backgroundColor:"#1E3A8A", width:70,height:30, justifyContent:"center", alignItems:"center", marginTop:12, borderRadius:3}}>
                        <Text style={{color:"#ffffff", fontSize:12}}>Delete</Text>
                      </TouchableOpacity>
              </View>


              <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:50}}>
              
                         <TouchableOpacity style={{height:55, width:55, borderColor:"#1e3a8a", borderWidth:1, borderRadius:6, justifyContent:"center", alignItems:"center"}}>
                          <Image source={require('../assets/Arrow.png')}/>
                        </TouchableOpacity>   
              
                          <TouchableOpacity
                          onPress={()=>Navigation.navigate("CampaignFinance")}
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



}