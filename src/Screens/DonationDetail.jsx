import { View, Text } from 'react-native'
import React from 'react'
import DonationDetailPage from '../components/DonationDetailPage'

const DonationDetail = ({route, navigation}) => {
  return (
    <View style={Styles.container}>
      <DonationDetailPage route={route} navigation={navigation}/>
    </View>
  )
}

export default DonationDetail 

const Styles = {

container:{
flex:1

}

}