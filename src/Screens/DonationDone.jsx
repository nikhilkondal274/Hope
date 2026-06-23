import { View, Text,StatusBar, ImageBackground, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import Share from '../assets/Share.svg'
import FaceBook from '../assets/FaceBook.svg'
import InstaGram from '../assets/InstaGram.svg'
import TwitteR from '../assets/TwitteR.svg'
import ShareTwo from '../assets/ShareTwo.svg'
import BackIcon from '../assets/BackIcon.svg'
import DonationHand from '../assets/DonationHand.svg'
import { useState, useEffect } from 'react'
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native'


const DonationDone = ({route}) => {

  const {campaignId} = route.params;

  const [campaign, setCampaign] = useState(null)
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();


  
  useEffect (()=>{
    const unsubscribe = firestore()
    .collection('donations')
    .doc(campaignId)
    .onSnapshot(doc => {
      if(doc.exists){
        setCampaign({id: doc.id, ...doc.data(),

        });
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [campaignId]);

  if (loading){
    return(
      <View style={Styles.loadingCircle}>
              <ActivityIndicator color="#c7c7c7" size="large" />
            </View>
    );
  }


  return (
    <View style={Styles.container}>

        <StatusBar translucent backgroundColor="transparent" /> 

        <ImageBackground
                source={require("../assets/Thankyou.png")}
                style={Styles.image}
                imageStyle={Styles.imageRadius}
              ></ImageBackground>

        <View style={Styles.UpperSection}>
        <Image  source={require("../assets/Tick.png")} style={Styles.tickImage} />
        <Text style={Styles.thankYouText}>Thank You for Donation!</Text>
        <Text style={Styles.descriptionText}>You generously donated <Text style={{fontWeight:"700", fontSize:14}} > {campaign.finance?.goalCryptoAmount} BTC ${campaign.finance?.goalUsAmount} </Text> to the Food Campaign, helping provide meals to those in need.</Text>
        </View>

         <View style={Styles.SecondSection}>
        <Image  source={require("../assets/Tick.png")} style={Styles.secondTick} />
        <Text style={Styles.cryptoText}>Fiat was converted to crypto</Text>
        
        </View>

        <View style={Styles.ThirdSection}>
        
        <Text style={Styles.HashText}>Transaction Hash:</Text>
        <View style={{flexDirection:"row", alignItems:"center", gap:4, marginTop:2}}>
        <Text style={Styles.CodeText}>0x7d2a62b4abd5b63ac467c3262423d9f</Text><Share width={13} height={13} />
        </View>
        </View>

        <View style={Styles.SocialIcons}>

            <FaceBook/>
            <InstaGram/>
            <TwitteR/>
            <ShareTwo/>

        </View>

        <View style={Styles.Buttons}>

        <TouchableOpacity style={Styles.btnOne}>
        <BackIcon color="#1E3A8A" width={14} height={14} /><Text style={{color:"#1E3A8A", fontWeight:"700"}}>Back to Campaign</Text>
        </TouchableOpacity>

        <TouchableOpacity
        
        onPress={()=>navigation.navigate('Navbar', {screen:'Donation',})}

        style={Styles.btnTwo}>
        < DonationHand width={24} height={24} /><Text style={{color:"#fff", fontWeight:"700"}}>My Donations</Text>
        </TouchableOpacity> 

        </View>
      
    </View>
    
  )
}

export default DonationDone

const Styles ={

    container:{
        flex:1,
       
    },

    image: {
     height: 260,
  },

  UpperSection:{
    padding:20,
    justifyContent:"center",
    alignItems:"center",
  },

  tickImage:{
    height:50,
    width:50,
  },

  thankYouText:{
    fontSize:22,
    fontWeight:"700",
    color:"#222",
    marginTop:12,
    
  },

  descriptionText:{
    fontSize:12,
    color:"#2e2e2e",
    textAlign:"center",
    marginTop:4,
    
  },

  SecondSection:{
    
    justifyContent:"center",
    alignItems:"center",
    flexDirection:"row",
    gap:6,
  },

  cryptoText:{
    fontSize:16,
    color:"#00B050",
    textAlign:"center",
    fontWeight:"600",
  },

  secondTick:{
    width: 20,
    height: 20,
  },

  ThirdSection:{
    marginTop: 20,
    justifyContent:"center",
    alignItems:"center",
     
  },

  HashText:{
    fontWeight:"700",
  },

  CodeText:{
    color:"#1E3A8A",
    fontSize:12,
  },

  SocialIcons:{
    flexDirection:"row",
    gap:18,
    justifyContent:"center",
    marginTop:20,
  },

  Buttons:{
    padding:20,
    gap:10,
    marginTop:10,
  },

  btnOne:{
    width:"100%",
    height:54,
    borderColor:"#1E3A8A",
    borderWidth:0.5,
    borderRadius:5,
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    gap:8,
  },

  btnTwo:{
    width:"100%",
    height:54,
    backgroundColor:"#1E3A8A",
    borderRadius:5,
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    gap:8,
  },
  

  



}