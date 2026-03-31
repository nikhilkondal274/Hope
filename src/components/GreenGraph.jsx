import React from "react";
import { View, Text, Dimensions, Image } from "react-native";
import { LineChart } from "react-native-chart-kit";
import Icon from "react-native-vector-icons/MaterialIcons";

const GreenGraph = () => {

    const screenWidth = Dimensions.get("window").width -40;

 const data = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
    datasets: [
      {
        data: [20,40,30,35,55,75,60,55,75,95],
        color: () => "#3d9b2f",
        strokeWidth: 1
      }
    ]
  };

return (

<View style={Styles.card}>

      
      <View style={Styles.header}>
        <View>
          <Text style={Styles.subTitle}>Overall revenue</Text>
          <Text style={Styles.amount}>USD 5102763</Text>
        </View>

        <View style={Styles.dropdown}>
          <Text style={{color:"#555", fontSize:14}}>This Year</Text>
          <Image source = {require('../assets/downArrow.png')}/>
        </View>
      </View>

      
      <LineChart
        data={data}
        width={screenWidth - 0}
        height={160}
        withDots={false}
        withInnerLines={false}
        
        withVerticalLines={false}
        withShadow={true}
    
        chartConfig={{
          backgroundGradientFrom: "#F4F8FF",
          backgroundGradientTo: "#F4F8FF",

          fillShadowGradient:"#3d9b2f",
          fillShadowGradientOpacity:0.8,

          color: () => "#3d9b2f",
          labelColor: () => "#888",

          propsForBackgroundLines:{
            stroke:"#e6e6e6"
          }
        }}

        style={{
          marginTop:10,
          borderRadius:8,
          marginLeft:-20,
          marginTop:10
        }}
      />

    </View>

);
}

export default GreenGraph;


const Styles = {

    card:{
        flex:1,
    backgroundColor:"#F4F8FF",
    padding:20,
    borderRadius:10,
    margin:15,
    width:320,
    marginLeft:0
    
    
  },

  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    
  },

  subTitle:{
    color:"#7a7a7a",
    fontSize:16
  },

  amount:{
    fontSize:20,
    fontWeight:"600",
    marginTop:4
  },

  dropdown:{

    alignItems:"center",
    flexDirection:"row",
    gap:4,
    marginTop:-30,
  }

}