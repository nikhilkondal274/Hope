import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native'
import {useNavigation} from '@react-navigation/native'
import LikeIcon from '../assets/like.svg';
import StopWatchIcon from '../assets/StopWatch.svg';
import RingBellIcon from '../assets/RingBell.svg';
import TrophyIcon from '../assets/Trophy.svg';





const Notification = [
  {
    id:'1',
    title:'New Campaign',
    subtitle:'our donation helped feed 45 children today. Thank you for making an impact',
    icon: LikeIcon,
  },
  {
    id:'2',
    title:'Campaign',
    subtitle:'Only 5 days left - Meal for Street Kids campaign still needs 12,500 to complete',
    icon: StopWatchIcon,
  },
  {
    id:'3',
    title:'New Campaign',
    subtitle:'New Campaign Live: Warm Meals for Homeless - 40 families need support.Tap to explore and help make a difference.',
    icon: RingBellIcon,
  },
  {
    id:'4',
    title:'Campaign',
    subtitle:'You were part of the top supporters for this campaign. Your kindness made a real change.',
    icon: TrophyIcon,
  },
  {
    id:'5',
    title:'New Campaign',
    subtitle:'our donation helped feed 45 children today. Thank you for making an impact',
    icon: LikeIcon,
  },
  {
    id:'6',
    title:'Campaign',
    subtitle:'Only 5 days left - Meal for Street Kids campaign still needs 12,500 to complete',
    icon: StopWatchIcon,
  },
  {
    id:'7',
    title:'New Campaign',
    subtitle:'New Campaign Live: Warm Meals for Homeless - 40 families need support.Tap to explore and help make a difference.',
    icon: RingBellIcon,
  },
  {
    id:'8',
    title:'Campaign',
    subtitle:'You were part of the top supporters for this campaign. Your kindness made a real change.',
    icon: TrophyIcon,
  },
    {
    id:'9',
    title:'Campaign',
    subtitle:'Only 5 days left - Meal for Street Kids campaign still needs 12,500 to complete',
    icon: LikeIcon,
  },
  {
    id:'10',
    title:'New Campaign',
    subtitle:'New Campaign Live: Warm Meals for Homeless - 40 families need support.Tap to explore and help make a difference.',
    icon: StopWatchIcon,
  },
  {
    id:'11',
    title:'Campaign',
    subtitle:'You were part of the top supporters for this campaign. Your kindness made a real change.',
    icon: RingBellIcon,
  },
  {
    id:'13',
    title:'New Campaign',
    subtitle:'New Campaign Live: Warm Meals for Homeless - 40 families need support.Tap to explore and help make a difference.',
    icon: StopWatchIcon,
  },
  {
    id:'14',
    title:'Campaign',
    subtitle:'You were part of the top supporters for this campaign. Your kindness made a real change.',
    icon: RingBellIcon,
  },

];

const Notifies = () => {

const navigation = useNavigation();


const renderItem = ({item}) => {
  const Icon = item.icon; 
  
return(
  <View style={Styles.card}>

    <View style={Styles.borderImage}>
    {Icon && <Icon width={18} height={18}/>}
  </View>

    <View style={Styles.titleArea}>

      <Text>{item.title}</Text>
      <Text style={{color:"#8b8b8b", fontSize:10, marginTop:2}}>{item.subtitle}</Text>


    </View>



  </View>

);
};



  return (
    <View style={Styles.container}>
      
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
                      }}
                    >
                      <Image source={require('../assets/Backbtn.png')} />
                    </TouchableOpacity>
            
                    <Text style={{ fontSize: 16, fontWeight: 'semibold' }}>
                      Notifications
                    </Text>
      
      
                    <View style={Styles.bellIcon}>
                                <Image source={require('../assets/Bell.png')} />
                              </View>
                  </View>

                  <View style={{ flex: 1, marginTop:18 }}>
                    
                    <FlatList
                    data={Notification}
                    keyExtractor={(item)=>item.id.toString()}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 50 }}
                   
                    />
                    
                  </View>


    </View>
  )
}

export default Notifies


const Styles = {

container:{
  padding:20,
  flex:1,
   
  
},


       AddCampaign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between",
  },

   bellIcon: {
    borderRadius: 50,
    borderColor: '#cacbcb',
    borderWidth: 0.5,
    height: 38,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card:{
    padding:10,
    borderWidth:1,
    borderColor:"#DDE7FF",
    borderRadius:8,
    backgroundColor:"#ffff",
    flexDirection:"row",
    alignItems:"center",
    marginVertical:6,
   

  },
  titleArea:{
 flexShrink:1,
 marginLeft:12
  },

  borderImage:{
    height:34,
    width:34,
    backgroundColor:"#fcf4f4",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:30,
    marginTop:-8
  },

}