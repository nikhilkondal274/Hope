import { View, Text } from 'react-native'
import React from 'react'
import DetailPage from '../components/DetailPage'

const CampaignSingleDetails = ({route, navigation}) => {
  return (
    <View style={{ flex: 1 }} >
      
      <DetailPage route={route} navigation={navigation}/>
      
    </View>
  )
}


export default CampaignSingleDetails