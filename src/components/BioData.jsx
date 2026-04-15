import { View, Text } from 'react-native'
import React from 'react'


const InfoRow = ({ label, value }) => {
  return (
    <View style={Styles.row}>
      <Text style={Styles.label}>{label}</Text>
      <Text style={Styles.value}>{value}</Text>
    </View>
  );
};



const BioData = () => {
  return (
    <View >
    <View style={Styles.card}>
      <InfoRow label="Phone Number" value="626-868-9284" />
      <InfoRow label="Company Name" value="Food Care Official" />
      <InfoRow label="Address" value="1200 Hope Street, Washington, DC 20005, USA" />
      <InfoRow label="Website URL" value="www.foodcareofficial.com" />
      <InfoRow label="Founded Year" value="2006" />
      <InfoRow label="About Company" value="A food campaign company works to fight hunger by organizing donation drives, fundraising events, and community programs to provide meals to people in need. " />

    </View>
    </View>
  )
}

export default BioData

const Styles = {
    
    card: {
    paddingHorizontal:14,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginTop:18
    
  },

  row: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderTopWidth: 0.5,
    borderTopColor: '#EAEAEA',
    
  },

  label: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
    width: '35%',
  },

  value: {
    fontSize: 9,
    color: '#6B8E8E', 
    width: '60%',
    textAlign: 'left',
    
  },

 


}