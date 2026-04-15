import { View, Text, FlatList} from 'react-native';
import React from 'react';
import Btcs from '../assets/Btcs.svg';
import Bin from '../assets/Bin.svg';
import Eth from '../assets/Eth.svg';

const BitcoinCard = () => {

 

    const cryptoData = [
    {
      id: '1',
      name: 'Bitcoin',
      short: 'BTC',
      value: '0.00014',
      price: '$15',
      icon: Btcs,
    },
    {
      id: '2',
      name: 'Binance',
      short: 'BNB',
      value: '843.00',
      price: '$8,291',
      icon: Bin,
    },
    {
      id: '3',
      name: 'Ethereum',
      short: 'ETH',
      value: '648.973',
      price: '$28,291',
      icon: Eth,
    },
  ];


  
    
      return (
      <FlatList
                data={cryptoData}
                horizontal
                keyExtractor={item => item.id}
                renderItem={({ item }) => {
                   const Icon = item.icon;

                   return (
                  
                  <View style={Styles.card}>
                    <View style={Styles.row}>
                      <View style={{width:36, height:36, backgroundColor:"#1e3b8a", borderRadius:6, justifyContent:"center", alignItems:"center", marginRight:10}}>
                      <Icon height={20} width={20} />
                      </View>
                      
      
                      <View>
                        <Text style={Styles.title}>{item.name}</Text>
                        <Text style={Styles.subtitle}>{item.short}</Text>
                      </View>
                    </View>
      
                    <Text style={Styles.amount}>{item.value}</Text>
                    <Text style={Styles.price}>{item.price}</Text>
                  </View>
                   );
                }}
              />
    
 );
};

export default BitcoinCard;

const Styles = {


 card:{
    width:140,
    backgroundColor:"#ffffff",
    padding:15,
    borderRadius:12,
    marginRight:10,
    marginTop:14,
     shadowColor: "#00000014",
    shadowOpacity: 0.0,
    shadowRadius: 1,
    elevation: 0.5,
    
  },

  row:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:15
  },

  icon:{
    width:36,
    height:36,
    marginRight:10,
    resizeMode:"contain",
  },

  title:{
    fontSize:14,
    fontWeight:"600"
  },

  subtitle:{
    color:"#888",
    fontSize:12
  },

  amount:{
    fontSize:14,
    fontWeight:"semibold"
  },

  price:{
    color:"#888"
  },
  
};
