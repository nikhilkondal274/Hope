import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

const CampaignCard = () => {

const campaigns = [
  { title: "Eat Good, Feel Good!", value: 150, progress: 0.25 },
  { title: "Flavors That Bring Us Together....", value: 200, progress: 0.35 },
  { title: "Fresh. Flavorful. For Everyone...", value: 250, progress: 0.45 },
  { title: "Flavors That Bring Us Together...", value: 300, progress: 0.55 },
  { title: "Flavors That Bring Us Together...", value: 350, progress: 0.65 },
];





  return (


    <View style={Styles.card}>

      {/* Header */}
      <View style={Styles.header}>
        <Text style={Styles.title}>Top 5 Campaigns</Text>

        <View style={Styles.dropdown}>
          <Text style={Styles.dropdownText}>This Year</Text>
          <Icon name="keyboard-arrow-down" size={20} color="#333"/>
        </View>
      </View>

      {/* Campaign List */}
      {campaigns.map((item, index) => (
        <View key={index} style={Styles.row}>

          <Text style={Styles.campaignTitle}>{item.title}</Text>

          <View style={Styles.progressRow}>

            <View style={Styles.progressBackground}>
              <View 
                style={[
                  Styles.progressFill,
                  { width: `${item.progress * 100}%` }
                ]}
              />
            </View>

            <Text style={Styles.amount}>$ {item.value}</Text>

          </View>

        </View>
      ))}

    </View>


  )
}

export default CampaignCard


const Styles = {

    card:{
  backgroundColor:"#F4F8FF",
  padding:20,
  borderRadius:12,
  margin:6,
  width:"100%",
  marginLeft:0
},

header:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
  marginBottom:8
},

title:{
  fontSize:16,
  color:"#666"
},

dropdown:{
  flexDirection:"row",
  alignItems:"center"
},

dropdownText:{
  marginRight:4,
  color:"#333"
},

row:{
  marginBottom:10
},

campaignTitle:{
  fontSize:12,
},

progressRow:{
  flexDirection:"row",
  alignItems:"center"
},

progressBackground:{
  flex:1,
  height:8,
  backgroundColor:"#cfcfd4",
  borderRadius:10,
  overflow:"hidden",
  marginRight:12
},

progressFill:{
  height:8,
  backgroundColor:"#3c8f2f",
  borderRadius:10
},

amount:{
  fontSize:12,
  fontWeight:"500"
}

}