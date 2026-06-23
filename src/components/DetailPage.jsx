import { View, Text, TouchableOpacity, Image, ImageBackground,StatusBar,ActivityIndicator,  ScrollView, } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import CampaignsFinance from '../components/CampaignsFinance'
import DonationDetailCard from '../components/DonationDetailCard'
import React, { useState, useEffect } from 'react'
import Share from '../assets/Share.svg'
import BackBtn from '../assets/BackBtn.svg'
import firestore from '@react-native-firebase/firestore'
import DonationPayCard from '../components/DonationPayCard'






const DetailPage = ({route}) => {

   const {campaignId} = route.params;

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  
const navigation = useNavigation();

  useEffect(()=> {
    const unsubscribe = firestore()
    .collection('campaigns')
    .doc(campaignId)
    .onSnapshot(doc => {
      if(doc.exists){
        setCampaign({ id: doc.id, ...doc.data(),
         });
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [campaignId]);

  if (loading) {
    return (
      <View style={Styles.loadingCircle}>
        <ActivityIndicator color="#c7c7c7" size="large" />
      </View>
    );
  }

  if (!campaign) {
    return (
      <View style={Styles.center}>
        <Text>Campaign not found</Text>
      </View>
    );
  }

    
  const data = [
    { id: 1, title: "Banner Image", img: require("../assets/boy.png") },
    { id: 2, title: "Background Image", img: require("../assets/boys.png") },
    { id: 3,  img: require("../assets/Squad.png") },
    { id: 4, img: require("../assets/smile.png") },
    
  ];

  





  return (
     <View style={{ flex: 1 }} >
      

     <StatusBar
     
     translucent backgroundColor="transparent" /> 

    <ScrollView
    stickyHeaderIndices={[1]}
    
    showsVerticalScrollIndicator={false}>
 
    


        <ImageBackground
        source={require("../assets/frameTwo.png")}
        style={Styles.image}
        imageStyle={Styles.imageRadius}
      >
        
        
        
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
                          backgroundColor:"#ffffff34"
                        }}
                      >
                        <BackBtn height={16} width={16} />
                      </TouchableOpacity>
              
                      
                    </View>

  

                    <View style={{position:"absolute", bottom:30, left:20, paddingHorizontal:10}}>
                        <Text style={{color:"#fff"}}>You donated </Text>
                        <Text style={{fontSize:16, fontWeight:"bold", color:"#39DD62",right:6}}>  BTC {campaign?.finance?.raisedAmount ?? 0}  </Text>
                    </View>
                    
                    <TouchableOpacity style={{position:"absolute", bottom:30, right:20, paddingHorizontal:10, backgroundColor:"#f7941aa2", paddingVertical:6, borderRadius:4}}>

                        <Text style={{color:"#fff", fontSize:13}}> 9 Days Left</Text>
                    </TouchableOpacity>



                     </ImageBackground>



                    <View style={Styles.cardArea}>

                      

                      <DonationPayCard item={campaign}
                      route={route}/>
                        
                       
                      
                      
                    </View>






      
    <View style={Styles.CampaignInfo}>
        <Text style={{fontSize:13, color:"#1E3A8A"}}>Campaigns Information </Text>
        <Text style={{fontSize:14,marginTop:6}}>{campaign.information?.name}</Text>
        
        <Text style={{fontSize:12,color:"#5A5555"}}>{campaign.information?.description}</Text>
    </View>

    <View style={Styles.CampaignInfos}>
        <Text style={{fontSize:13, color:"#1E3A8A"}}>Campaigns Gallery </Text>
        <Text style={{fontSize:13,marginTop:4}}>Photos </Text>

        
        <View style={Styles.imgCont}>
            {data.map((item)=>(
            <View key={item.id} style={Styles.card}>
            <ImageBackground
            source={item.img}
            style={Styles.imageNew}
            imageStyle={Styles.imageRadius}
            >
                {item.title && (
                <View style={Styles.overlay}>

                    <Text style={Styles.text}> {item.title}</Text>
                </View>

                )}


            </ImageBackground>

                
            </View>

            ))}
        </View>

        <View style={{marginTop:12, flexDirection:"row", justifyContent:""}}>
            
            <View style={{ position:"relative", justifyContent:"center"}}>
              <Text style={{marginBottom:5}}>Video</Text>
            <Image source={require('../assets/boy.png')}  />
            <Image source={require('../assets/play.png')} style={{position:"absolute", marginLeft:30, marginTop:20}} />
            </View>

            <View style={{marginTop:22, flexShrink:1, marginLeft:10}}>
              <Text style={{fontSize:12, fontWeight:700}} >{campaign.gallery?.videos?.[0]?.videoUrl}</Text>
              <Text style={{fontSize:10,marginTop:3}}>{campaign.gallery?.videos?.[0]?.videoDescription}</Text>
            </View>
        </View>



        <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginTop:16}}>

        <View style={{flexDirection:"row", alignItems:"center"}}>
          <Text style={{color:"#1E3A8A", fontSize:12}}>Campaigns Finance </Text> 
          <Image source={require('../assets/sidearrow.png')} style={{height:16, width:16, tintColor:"#1E3A8A", marginLeft:-4, marginTop:2}}/>
        </View>

        <View style={{flexDirection:"row", alignItems:"center", gap:6}}>
          <Text style={{fontSize:9, textDecorationLine:"underline", fontStyle:"italic"}}>1 BTC @ Exchange rate of  USD 1,11,647.50</Text>

           <Share width={12} height={12}/>

        </View>

        </View>

        <CampaignsFinance campaignId={campaignId}/>

        <View style={{marginTop:20}}>
            <View style={{flexDirection:"row", alignItems:"center"}}>
                      <Text style={{color:"#1E3A8A", fontSize:12}}> Your Donation Details  </Text> 
                      <Image source={require('../assets/sidearrow.png')} style={{height:16, width:16, tintColor:"#1E3A8A", marginLeft:-4}}/>
                    </View>

                    <DonationDetailCard/>

        </View>
        
        

        <TouchableOpacity
        
        onPress={() => navigation.navigate('Navbar', {screen: 'Explore',})}

        style={{height:55, borderColor:"#1E3A8A", borderWidth:2, borderRadius:8, marginTop:20, justifyContent:"center", alignItems:"center", marginTop:40}}>
            <Text style={{color:"#1E3A8A"}}>More Campaign</Text>
        </TouchableOpacity>


        
        
        
        
    </View>
    
</ScrollView>




    </View>
  )
}

export default DetailPage


const Styles = {


cardArea: {

  paddingTop: 40,
  marginTop:-58,
},


    AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
    paddingTop:50,
    paddingLeft:20
    
  },

    image: {
     height: 220,
    justifyContent: "flex-start",
  },



  CampaignInfo: {
  marginHorizontal: 20,
  marginTop:20,
  
},

CampaignInfos: {
  paddingHorizontal: 20,
  marginTop: 15,
},

   card: {
    width: 75,
    marginTop:10
    
  },

  imgCont:{
    flexDirection: "row",
    justifyContent: "space-between",
    
  },

    imageNew: {
    height: 80,
    
    justifyContent: "flex-end",
  },

  overlay: {
    backgroundColor: "rgba(27, 13, 180, 0.56)",
    paddingVertical: 5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
   imageRadius: {
    borderRadius: 8,
  },

    text: {
    color: "#fff",
    textAlign: "center",
    fontSize: 8,
  },
  
  loadingCircle:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    
  }

}