import { View, Text } from 'react-native'
import React from 'react'

const SettingScreen = () => {
  return (
    <View style={Styles.Container}>
      <Text>SettingScreen</Text>
    </View>
  )
}

export default SettingScreen

const Styles = {
    Container:{
        padding:20,
    }
}