import { View, Text, Image,FlatList } from 'react-native';
import React from 'react';

const BitcoinCard = () => {

    const cryptoData = [
    {
      id: '1',
      name: 'Bitcoin',
      short: 'BTC',
      value: '0.00014',
      price: '$15',
      icon: require('../assets/Bitcoin.png'),
    },
    {
      id: '2',
      name: 'Binance',
      short: 'BNB',
      value: '843.00',
      price: '$8,291',
      icon: require('../assets/Binance.png'),
    },
    {
      id: '3',
      name: 'Ethereum',
      short: 'ETH',
      value: '648.973',
      price: '$28,291',
      icon: require('../assets/Ethereum.png'),
    },
  ];


  return (
    <View style={Styles.boxOne}>
      <FlatList
                data={cryptoData}
                horizontal
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <View style={Styles.card}>
                    <View style={Styles.row}>
                      <Image source={item.icon} style={Styles.icon} />
      
                      <View>
                        <Text style={Styles.title}>{item.name}</Text>
                        <Text style={Styles.subtitle}>{item.short}</Text>
                      </View>
                    </View>
      
                    <Text style={Styles.amount}>{item.value}</Text>
                    <Text style={Styles.price}>{item.price}</Text>
                  </View>
                )}
              />
    </View>
  );
};

export default BitcoinCard;

const Styles = {


 card:{
    width:140,
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginRight:10,
    marginTop:14,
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
