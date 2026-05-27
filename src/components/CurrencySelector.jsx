import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";


const CurrencySelector = () => {      

const [selected, setSelected] = useState("btc");

const currencies = [

  { id: "btc", label: "BTC", icon: require('../assets/BTC.png') },
  { id: "eth", label: "ETH", icon: require('../assets/ETH.png') },
  { id: "bnb", label: "BTC", icon: require('../assets/BTCC.png') },
  { id: "sol", label: "BTC", icon: require('../assets/BTCCC.png') },
  { id: "matic", label: "MATIC", icon: require('../assets/MATIC.png') },

];





  return (
    <View style={Styles.container}>
     

      <View style={Styles.row}>
        {currencies.map((item) => {
          const isSelected = selected === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelected(item.id)}
              style={[
                Styles.button,
                isSelected && Styles.selectedButton,
              ]}
            >
              <Image source={item.icon} style={Styles.icon}/>
              <Text
                style={[
                  Styles.label,
                  isSelected && Styles.selectedLabel,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  )
}

export default CurrencySelector

const Styles = {

    container: {
    
  },

  row: {
    flexDirection: "row",
    marginTop:10

    // if not supported, use margin
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#f5f5f5",
    marginRight: 6,
    marginBottom: 10,
  },
  selectedButton: {
    borderColor: "orange",
    backgroundColor: "#fff7ed",
  },
  icon: {
    marginRight: 8,
  },
  label: {
    color: "#333",
    fontSize:10
  },
  selectedLabel: {
    color: "orange",
    fontWeight: "600",
  },
}