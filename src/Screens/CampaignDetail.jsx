import { View, Text, TouchableOpacity, Image, ImageBackground,StatusBar, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import CampaignsFinance from '../components/CampaignsFinance'
import BottomButton from '../components/BottomButton'


const CampaignDetail = () => {

     const data = [
    { id: 1, title: "Banner Image", img: require("../assets/boy.png") },
    { id: 2, title: "Background Image", img: require("../assets/boys.png") },
    { id: 3, img: require("../assets/Squad.png") },
    { id: 4, img: require("../assets/smile.png") },
  ];

  


const Navigation = useNavigation();


  return (
    
    <View style={{ flex: 1 }}>

     <StatusBar translucent backgroundColor="transparent" />


 
    <View style={Styles.container}>


        <ImageBackground
        source={require("../assets/frameSecond.png")}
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
                    </ImageBackground>
                    
    </View>
    <ScrollView showsVerticalScrollIndicator={false}>

 

      
    <View style={Styles.CampaignInfo}>
        <Text style={{fontSize:13, color:"#1E3A8A"}}>Campaigns Information... </Text>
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

        <BottomButton nextScreen={"ThankYouScreen"} />


        
        
        
        
    </View>


</ScrollView>

    </View>
  )

}

export default CampaignDetail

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
    margin:20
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

  

}