import { View, Text,Image, FlatList, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from '../assets/edit.svg'
import { useNavigation } from '@react-navigation/native';




const DATA = [
  {
    id: '1',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 50,
    image: require("../assets/Boy2.png"),
  },
  {
    id: '2',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 50,
    image: require("../assets/boy.png"),
  },
  {
    id: '3',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 50,
    image: require("../assets/newboy.png"),
  },
  {
    id: '4',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 80,
    image: require("../assets/newboy.png"),
  },
  {
    id: '5',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 82,
    image: require("../assets/newboy.png"),
  },
    {
    id: '6',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 82,
    image: require("../assets/newboy.png"),
  },
    {
    id: '7',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 82,
    image: require("../assets/newboy.png"),
  },
    {
    id: '8',
    title: 'Awareness of ecosystem',
    subtitle: "Join our NGO in preserving nature's balance...",
    progress: 82,
    image: require("../assets/newboy.png"),
  },
];




const CampaignList = ({ onCardPress }) => { 

const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <TouchableOpacity item={item} onPress={() => onCardPress(item)} style={Styles.card}>
      <Image source={
        typeof item.image === 'string'
        ?{uri: item.image}
       : item.image  }
       style={Styles.image} />

      <View style={Styles.content}>
        <View style={Styles.header}>
          <Text style={Styles.title}>{item.title}</Text>
          <View style={Styles.statusDot} />
        </View>

        <Text style={Styles.subtitle}>{item.subtitle}</Text>

        <View style={Styles.progressRow}>
          <Text style={Styles.label}>Donation</Text>
          <Text style={Styles.percent}>{item.progress}%</Text>
        </View>

        <View style={Styles.progressBar}>
          <View
            style={[Styles.progressFill, { width: `${item.progress}%` }]}

          />
          
         
        </View>
        
      </View>

     

      
    </TouchableOpacity>
  );

  return (
    
    <View style={{marginTop:14, flex: 1,}}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        
      />
    </View> 

   
  );

} 

export default CampaignList

const Styles = {
  card: {
     height:95,
    flexDirection: 'row',
    backgroundColor: '#F5F7FB',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',

    elevation: 1.5, 
  },


  image: {
    width: 70,
    height: 70,
    borderRadius: 6,
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 10,
    borderWidth:3,
    borderColor:"#08D43F",
    marginRight:-25
  },

  subtitle: {
    fontSize: 10,
    color: '#777',
    marginVertical: 4,
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  label: {
    fontSize: 12,
  },
  
  percent: {
    fontSize: 10,
  },

  progressBar: {
    height: 6,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginTop: 4,
    flexDirection:"row",
    
    
  },

  progressFill: {
    height: 6,
    backgroundColor: '#1E3A8A',
    borderRadius: 5,
    
  },
}