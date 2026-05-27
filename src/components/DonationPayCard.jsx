import { View, Text,Image, TouchableOpacity, TextInput } from 'react-native'
import CheckBox from '@react-native-community/checkbox'
import React, {useState} from 'react'


const DonationPayCard = () => {

const [remember, setRemember] = useState(false);






  return (
    <View>
      <View style={Styles.DonationCard}>
                    <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                    <Text style={{color:"#0a0a0a", fontSize:14}}>Donation </Text>
                    <Text style={{color:"#080808", fontSize:13}}>40% </Text>
                    </View>

                    <View style={Styles.progressBar}>
                        <View
                                    style={[Styles.progressFill, { width: "40%" }]}
                        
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
                              tintColors={{ true: "#1E3A8A", flase: "gray" }}/>
                    
                            <Text style={{color: '#212121', fontSize:11, flexShrink:1,}}>Yes, I want to see how I’m helping to provide food for children, families and communities in need. Send me occasional updates.</Text>
                            
                            </View>

                            <TouchableOpacity style={{flexDirection:"row", gap:8, backgroundColor:"#FECB01", height:55, borderRadius:8, justifyContent:"center", alignItems:"center", marginTop:14}}>
                               <Image source={require('../assets/hand.png')}/> <Text>Donate Now</Text>
                            </TouchableOpacity>

                </View>
    </View>
  )
}

export default DonationPayCard;

const Styles = {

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
    zIndex: 10,  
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


