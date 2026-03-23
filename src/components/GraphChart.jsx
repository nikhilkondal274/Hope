import React from "react";
import { View, Text, Dimensions, TouchableOpacity, Image  } from "react-native";
import { LineChart } from "react-native-chart-kit";
import Icon from "react-native-vector-icons/MaterialIcons";



const GraphChart = () => {

  const screenWidth = Dimensions.get("window").width;

  const data = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
    
    datasets: [
      {
        data: [50,200,700,1500,2000,2800,4000,5000],
        color: () => "#2a2aff",
        strokeWidth: 0.5
      },
      {
        data: [40,180,650,1100,1600,2200,3500,4300],
        color: () => "#ff7a00",
        strokeWidth: 0.5
      },
      {
        data: [30,150,500,900,1200,1700,2500,3500],
        color: () => "#0047ab",
        strokeWidth: 0.5
      },
      {
        data: [20,100,400,650,900,1400,1900,2400],
        color: () => "#1da1f2",
        strokeWidth: 0.5
      },
      {
        data: [0,70,200,350,500,1000,1050,1300],
        color: () => "#6a0dad",
        strokeWidth: 0.5
      }
    ],


    
  };


  return (
    

      <View style={Styles.card}>

        <View style={{flexDirection:"row", gap:10}}>

        <View style={Styles.graphCard}>

      <Text style={Styles.title}>Monthly Donations Trend</Text>


      

      <View style={{flexDirection:"row", gap:4, marginTop:8 }}>

        <View style={{flexDirection:"row", alignItems:"center"}}>
        <View style={{height:10,width:10, backgroundColor:"#2a2aff"}}>
         </View> <Text style={{color:"#929292", fontSize:10}}>  BTC</Text> 
         </View>

         <View style={{flexDirection:"row", alignItems:"center"}}>
        <View style={{height:10,width:10, backgroundColor:"#E36E04"}}>
         </View> <Text style={{color:"#929292", fontSize:10}}>  BNB</Text> 
         </View>

         <View style={{flexDirection:"row", alignItems:"center"}}>
        <View style={{height:10,width:10, backgroundColor:"#023F92"}}>
         </View> <Text style={{color:"#929292", fontSize:10}}>  ETH</Text> 
         </View>

         <View style={{flexDirection:"row", alignItems:"center"}}>
        <View style={{height:10,width:10, backgroundColor:"#0099F7"}}>
         </View> <Text style={{color:"#929292",fontSize:10}}>  SOL</Text> 
         </View>

         <View style={{flexDirection:"row", alignItems:"center"}}>
        <View style={{height:10,width:10, backgroundColor:"#5A0A7A"}}>
         </View> <Text style={{color:"#929292", fontSize:10}}>  MATIC</Text> 
         </View>

      

      </View>


      
      


        </View>


        <View style={Styles.downBtn}>

        <TouchableOpacity style={Styles.dropdown}>
      
      <Text style={Styles.text}>Monthly</Text>

      <Image source={require('../assets/downArrow.png')}/>

    </TouchableOpacity>  
          
        </View>

        </View>

      

      <View style={Styles.cardGraph}>  

            

      
      
       
      <LineChart
      
        data={data}
        width={screenWidth -50}
        height={180}
        yAxisPrefix="$"
        xLabelsOffset={-2}
        
        withVerticalLines={false}
        withShadow={false}
        chartConfig={{
          
         backgroundGradientFrom: "#fffffffa",
         backgroundGradientTo: "#ffffff",
         fillShadowGradient: "#fff",

        
        
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,

          propsForDots: {
            r: "0",
            strokeWidth: "0.5",
            stroke: "#fff",

            
          },

            propsForBackgroundLines: {
    strokeWidth: 0.5,
    stroke: "#e3e3e3",
    strokeDasharray: "0"
  }

        }}
      
        style={{
          borderRadius: 10,
          
          marginLeft:-20,
          marginTop:20
        }}
      />

      </View>

      
    

    </View>

    
  )
}

export default GraphChart

const Styles = {

   card:{
    
    flex:1,
    marginTop:20,
     backgroundColor:"#ffffff",
    borderRadius:8,
    padding:20,
    
  },



  title:{
    fontSize:14,
    fontWeight:"600",
    
  
  },

  dropdown:{
    flexDirection:"row",
  
    alignItems:"center",
    justifyContent:"space-between",
    borderWidth:1,
    borderColor:"#d9d9d9",
    borderRadius:6,
    paddingHorizontal:10,
    paddingVertical:8,
    width:80,
    backgroundColor:"#fff"
  },

  text:{
    fontSize:12,
    color:"#7a7a7a"
  },

  

}