import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import React, { useState } from 'react';




const StyleTabs = () => {

  const categories = ['All Category', 'Education', 'Health', 'Social', 'Other', 'Food', 'Finance', 'News'];
  const [selected, setSelected] = useState('All Category');

  return (
    <View style={{ marginTop:14, }}>
      
    <FlatList
    style={{}}
    data={categories}
    horizontal
    shownHorizontalScrollIndicator={false}
    keyExtractor={(item,index) => index.toString()}
    contentContainerStyle={{paddingHorizontal:10}}
    renderItem={({item}) => (

        <TouchableOpacity 
        onPress={() => setSelected(item)}
        style={[
            Styles.tab,
            selected === item && Styles.activeTab
        ]}
        >
            <Text
            style={[Styles.text,
                selected === item && Styles.activeText
            ]}
            >

                {item}

            </Text>

        </TouchableOpacity>

    )}
    
    
    />

    </View>

    

    


  );
};

export default StyleTabs;

const Styles = {

     

  tab: {
    
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 5,
    alignSelf: "flex-start", 
  },

  activeTab: {
    backgroundColor: "#1E3A8A",
    borderColor: "#1E3A8A",
  },

  text: {
    color: "#777",
    fontSize: 12,
  },

  activeText: {
    color: "#fff",
    fontWeight: "700",
  },

}
