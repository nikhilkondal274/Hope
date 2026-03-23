import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

const ImageCard = ({ item, onSelect, onDelete }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderRadius: 10,
        backgroundColor: "#F3F7FF",
      }}
    >
      {/* Image */}
      <Image
        source={require('../assets/Stock.png')}
        style={{ width: 36, height: 36, borderRadius: 6 }}
      />

      {/* File Name */}
      <Text style={{ flex: 1, marginLeft: 10, fontSize:11 }}>
        {item.name}
      </Text>

      {/* Banner Button */}
      <TouchableOpacity
        onPress={() => onSelect(item.id, "banner")}
        style={{
            
          paddingVertical: 6,
          paddingHorizontal: 12,
          borderRadius: 6,
          marginRight: 6,
          backgroundColor:
            item.selected === "banner" ? "#1e3a8a" : "#e5e7eb",
            
        }}
      >
        <Text
          style={{
            color: item.selected === "banner" ? "#fff" : "#64748b",
            fontSize:10,
          }}
        >
          Banner
        </Text>
      </TouchableOpacity>

      {/* Background Button */}
      <TouchableOpacity
        onPress={() => onSelect(item.id, "background")}
        style={{
          paddingVertical: 6,
          paddingHorizontal: 12,
          borderRadius: 6,
          marginRight: 6,
          backgroundColor:
            item.selected === "background" ? "#1e3a8a" : "#e5e7eb",
          }}
      >
        <Text
          style={{
            color: item.selected === "background" ? "#fff" : "#64748b",
            fontSize:10,
          }}
        >
          Background
        </Text>
      </TouchableOpacity>
{/* onPress={() => onDelete(item.id)} */}
      {/* Delete */}
      <TouchableOpacity  >
        <Image source={require('../assets/delete.png')}/>
      </TouchableOpacity>
    </View>
  );
};

export default ImageCard;