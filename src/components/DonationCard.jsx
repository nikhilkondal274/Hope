import { View, Text, Image } from 'react-native'
import React from 'react'

const DonationCard = () => {
  return (

    <View style={Styles.container}>

        <View style={Styles.cardOne}>
        <View>
            <Image source={require('../assets/child.png')} style={{}} />
        </View>

        <View style={Styles.cardInfo}>

            <Text style={{fontSize:12}}>Donate for poor peoples Nutrition And {"\n"}Food Security.</Text>
            
            <View style={{height: 1, backgroundColor: '#ededed', width:210, marginTop:8}}/>

            <View style={{marginTop:8}}>
            <Text style={{fontSize:10, color:'#919191'}}>Amount</Text>
           <View style={{flexDirection:'row'}}> 
          <Text style={{fontSize:11, color:'#1E3A8A'}}>$310.39  </Text>
           <Text style={{fontSize:11, color:'#F7931A'}}>(BNB0.346)</Text>


            <View style={{flexDirection:'row', alignItems:'center', gap:4, marginLeft:"auto",}}>
           <View style={{height:16, width:16, borderWidth:4, borderColor:'#08D43F', borderRadius:10}}>
            
        </View><Text style={{fontSize:12}}>Completed</Text>

        </View>
           
           </View>


           
        </View>

        

        </View>

        

        </View>

        
      
    </View>
  )
}

export default DonationCard

const Styles = {

    container:{
        marginTop:14,
        borderWidth: 0.5,
        borderColor: '#D4E1FF',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#FFFFFF',
    },

    cardInfo:{
        marginLeft:10,
    },

    cardOne:{
        flexDirection:'row',
        
        
    }
}

  
 
    
  


