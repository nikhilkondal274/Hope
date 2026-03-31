import { View, Text } from 'react-native'
import React from 'react'

const DonationDetailCard = () => {

  const financeData = [
  {
    label: "Donation Amount",
    type: "currency",
    value: "BTC 10,000 ⇄ $1115800000",
  },
  {
    label: "Transaction Hash",
    value: "0x7d2a62b4abd5b63ac467c3262423d9f",
  },
  {
    label: "Donation Date",
    value: "29 Nov, 2025",
  },
  {
    label: "Status",
    value: "Completed",
  },
  
];  




  return (
    <View style={Styles.card}>
  {financeData.map((item, index) => (
    <View
      key={index}
      style={[
        Styles.row,
        index !== financeData.length - 1 && Styles.border,
      ]}
    >
      <Text style={Styles.label}>{item.label}</Text>

      {/* Right Side Content */}
      <View style={Styles.rightContent}>
        
        {/* Currency */}
        {item.type === "currency" && (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            
            <Text style={Styles.value}>{item.value}</Text>
          </View>
        )}

        {/* Platform Fee */}
        {item.type === "fee" && (
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            <Text style={Styles.value}>{item.value} </Text>
            <Text style={Styles.change}>Change </Text>
            <Text style={Styles.value}>{item.extra}</Text>
          </View>
        )}

        {/* Link */}
        {item.type === "link" && (
          <Text style={Styles.link} numberOfLines={1}>
            {item.value}
          </Text>
        )}

        {/* Default */}
        {!item.type && (
          <Text style={Styles.value}>{item.value}</Text>
        )}

      </View>
    </View>
  ))}
</View>
  )
}

export default DonationDetailCard


const Styles = {

    card: {
    marginTop:12,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  row: {
    flexDirection: "row",
    padding: 8,
    alignItems: "center",
  },

  border: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  label: {
    flex: 1,
    fontSize: 11,
    fontWeight: "700",
  },

  rightContent: {
    
    alignItems: "flex-start",
  },

  value: {
    fontSize: 11,
    color: "#1E3A8A",
  },

  change: {
    color: "#3B82F6",
    fontSize: 11,
  },

  link: {
    color: "#2563EB",
    fontSize: 11,
  },

  btcIcon: {
    backgroundColor: "#F7931A",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },


}