import { View, Text, TouchableOpacity, Image, ImageBackground,StatusBar, ScrollView , TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import CampaignsFinance from '../components/CampaignsFinance'
import DonationDetailCard from '../components/DonationDetailCard'
import CheckBox from '@react-native-community/checkbox'
import React, {useState} from 'react'



const DetailPage = () => {

    
  const data = [
    { id: 1, title: "Banner Image", img: require("../assets/boy.png") },
    { id: 2, title: "Background Image", img: require("../assets/boys.png") },
    { id: 3, img: require("../assets/Squad.png") },
    { id: 4, img: require("../assets/smile.png") },
  ];


const Navigation = useNavigation();
const [remember, setRemember] = useState(false);



  return (
     <View style={{ flex: 1 }} >

     <StatusBar translucent backgroundColor="transparent" />


 
    <View style={Styles.container}>


        <ImageBackground
        source={require("../assets/frameTwo.png")}
        style={Styles.image}
        imageStyle={Styles.imageRadius}
      >
        
        
        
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
                          backgroundColor:"#ffffff62"
                        }}
                      >
                        <Image source={require('../assets/Backbtn.png')} />
                      </TouchableOpacity>
              
                      
                    </View>
                    <View style={{position:"absolute", bottom:30, left:20, paddingHorizontal:10,}}>
                        <Text style={{color:"#fff"}}>You donated </Text>
                        <Text style={{fontSize:16, fontWeight:"bold", color:"#39DD62"}}>BTC 0.0012 ($512) </Text>
                    </View>
                    <TouchableOpacity style={{position:"absolute", bottom:30, right:20, paddingHorizontal:10, backgroundColor:"#39dd62af", paddingVertical:6, borderRadius:4}}>
                        <Text style={{color:"#fff"}}>Completed</Text>
                    </TouchableOpacity>

                <View style={Styles.DonationCard}>
                    <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                    <Text style={{color:"#0a0a0a", fontSize:14}}>Donation </Text>
                    <Text style={{color:"#080808", fontSize:13}}>60% </Text>
                    </View>

                    <View style={Styles.progressBar}>
                        <View
                                    style={[Styles.progressFill, { width: "60%" }]}
                        
                                  />

                    </View>

                    <View style={{flexDirection:"row",justifyContent:"space-between",marginTop:8}}>
                    <Text style={{color:"#0a0a0a", fontSize:10}}>Raised: BTC 600 ($3000.50)  </Text>
                    <Text style={{color:"#080808", fontSize:10}}>Goal: BTC 1000 ($3000.50)  </Text>
                    </View>

                    <View style={{flexDirection:"row", marginTop:4, paddingBottom:6}}>
                        <Text style={{fontSize:11, fontWeight:"bold"}}>Transaction Hash:</Text>
                        <Text style={{fontSize:11, color:"#1E3A8A"}}>0x7d2a62b4abd5b63ac467c3262423d9f</Text>
                    </View>

                    <View style={{flexDirection:"row", justifyContent:"space-between", marginTop:10}}>
                        <Text>Make a Donation</Text>
                     <View style={{flexDirection:"row", alignItems:"center", gap:8}}> <Image source={require('../assets/bts.png')} />  <Text>Bitcoin (BTC)</Text> </View>
                    </View>

                    <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginTop:12}}>
                         <View style={{flexDirection:"row", alignItems:"center", gap:8,borderColor:"#BFBFBF", borderWidth:1, borderRadius:8, paddingHorizontal:10, width:140}}> 
                            <Image source={require('../assets/bts.png')} /><TextInput placeholder="0.08228809"  />
                         </View>  

                         <Image source={require('../assets/reshare.png')} />

                         <View style={{flexDirection:"row", alignItems:"center", gap:8,backgroundColor:"#D4E1FF", borderRadius:8, paddingHorizontal:10, width:100}}> 
                            <Image source={require('../assets/dollar.png')} /><TextInput placeholder="10,0000"  />
                         </View>   

                    </View>

                    <View style={Styles.checkboxContainer}>
                        
                              <CheckBox 
                              value={remember}
                              onValueChange={setRemember}
                              tintColors={{ true: "#1E3A8A", false: "gray" }}/>
                    
                            <Text style={{color: '#212121', fontSize:11, flexShrink:1,}}>Yes, I want to see how I’m helping to provide food for children, families and communities in need. Send me occasional updates.</Text>
                            
                            </View>

                            <TouchableOpacity style={{flexDirection:"row", gap:8, backgroundColor:"#FECB01", height:55, borderRadius:8, justifyContent:"center", alignItems:"center", marginTop:14}}>
                               <Image source={require('../assets/hand.png')}/> <Text>Donate Now</Text>
                            </TouchableOpacity>

                </View>




                    </ImageBackground>
                    
    </View>
    <ScrollView showsVerticalScrollIndicator={false}
     contentContainerStyle={{ paddingBottom: 40 }}
     style={{marginTop:260}} >

 

      
    <View style={Styles.CampaignInfo}>
        <Text style={{fontSize:13, color:"#1E3A8A"}}>Campaigns Information </Text>
        <Text style={{fontSize:14,marginTop:6}}>Awareness of ecosystem </Text>
        
        <Text style={{fontSize:12,color:"#5A5555"}}>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu,  Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rho ...Read More</Text>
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
              <Text style={{fontSize:12, fontWeight:700}} >Sed ut perspiciatis unde omnis iste natus</Text>
              <Text style={{fontSize:10,marginTop:3}}>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</Text>
            </View>
        </View>



        <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginTop:16}}>

        <View style={{flexDirection:"row", alignItems:"center"}}>
          <Text style={{color:"#1E3A8A", fontSize:12}}>Campaigns Finance </Text> 
          <Image source={require('../assets/sidearrow.png')} style={{height:16, width:16, tintColor:"#1E3A8A", marginLeft:-4, marginTop:2}}/>
        </View>

        <View style={{flexDirection:"row", alignItems:"center", gap:5}}>
          <Text style={{fontSize:9, textDecorationLine:"underline", fontStyle:"italic"}}>1 BTC @ Exchange rate of  USD 1,11,647.50</Text> <Image source={require('../assets/shreone.png')} style={{height:12, width:12}} />
        </View>

        </View>

        <CampaignsFinance/>

        <View style={{marginTop:20}}>
            <View style={{flexDirection:"row", alignItems:"center"}}>
                      <Text style={{color:"#1E3A8A", fontSize:12}}> Your Donation Details  </Text> 
                      <Image source={require('../assets/sidearrow.png')} style={{height:16, width:16, tintColor:"#1E3A8A", marginLeft:-4}}/>
                    </View>

                    <DonationDetailCard/>

        </View>
        
        

        <TouchableOpacity style={{height:55, borderColor:"#1E3A8A", borderWidth:1, borderRadius:8, marginTop:20, justifyContent:"center", alignItems:"center", marginTop:40}}>
            <Text style={{color:"#1E3A8A"}}>More Campaign</Text>
        </TouchableOpacity>


        
        
        
        
    </View>
    
</ScrollView>



    </View>
  )
}

export default DetailPage


const Styles = {

   container: {
        
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },


        AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
    paddingTop:50,
    paddingLeft:20
    
  },
    image: {
    height: 250,
    justifyContent: "flex-start",
  },

  imageRadius: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  CampaignInfo:{
    margin:20,
  },
  
  CampaignInfos:{
    padding:20,
    marginTop:-20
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
    height: 75,
    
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

  DonationCard:{
    
    marginTop:144,
    left:20,
    backgroundColor:"#D4E1FF",
    paddingHorizontal:10,
    paddingVertical:4,
    width:320,
    borderTopLeftRadius:8,
    borderTopRightRadius:8,
    height:86,
    zIndex: 20,  
  },

    progressBar: {

    height: 6,
    backgroundColor: '#ffffff',
    borderRadius: 5,
    marginTop: 4,
    flexDirection:"row",

    },

     progressFill: {
    height: 6,
    backgroundColor: '#1E3A8A',
    borderRadius: 5,
    
  },

    checkboxContainer: {
    flexDirection: 'row',
    marginTop:10,
  },


  

}