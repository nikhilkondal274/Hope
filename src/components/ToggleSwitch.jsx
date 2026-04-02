import React, { useState } from 'react';
import { View, TouchableOpacity, Animated, StyleSheet } from 'react-native';

const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false);
  const translateX = new Animated.Value(isOn ? 24 : 4);

  const toggleSwitch = () => {
    setIsOn(!isOn);

    Animated.timing(translateX, {
      toValue: isOn ? 2 : 26,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity activeOpacity={0.5} onPress={toggleSwitch}>
      <View style={[styles.container, { backgroundColor: isOn ? '#1E3A8A' : '#b7b7b7' }]}>
        <Animated.View
          style={[
            styles.circle,
            { transform: [{ translateX }] }
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ToggleSwitch;

const styles = StyleSheet.create({
  container: {
    width: 30,
    height: 18,
    borderRadius: 20,
    justifyContent: 'center',
    
  },
  circle: {
    width: 14,
    height: 14,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
});