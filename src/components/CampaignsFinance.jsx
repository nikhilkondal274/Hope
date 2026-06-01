import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react';
import firestore from '@react-native-firebase/firestore';






const CampaignsFinance = ({campaignId}) => {

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    if(!campaignId) return;

    const unsubscribe = firestore()
    .collection('campaigns')
    .doc(campaignId)
    .onSnapshot(doc => {
      if(doc.exists){
        setDetails({id: doc.id, ...doc.data()});
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [campaignId]);

  if(loading){
    return <ActivityIndicator size="large" />
  }

  const finance = details?.finance||{};

const financeData = [
  {
    label: "Currency",
    type: "currency",
    value: finance.currency || 'N/A',
  },
  {
    label: "Goal",
    value: `${finance.currency || ''} ${finance.goalCryptoAmount || 0} ⇄ $${finance.goalUsAmount || 0}`,
  },

  {
    label: "Platform Fee",
    type: "fee",
    value: "0.05%",
    extra: `${finance.currency || ''} ${finance.platformFeeCrypto || 0} ⇄ USD ${finance.platformFeeUsd || 0}`,
  },

  {
    label: "Transaction Hash",
    type: "link",
    value: finance.transactionHash || 'N/A',
  },

  {
    label: "Start Date",
    value: finance.startDate || 'N/A',
  },

  {
    label: "End Date",
    value: finance.endDate || 'N/A',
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
            <View style={Styles.btcIcon}>
              <Text style={{ color: "#fff", fontSize: 12 }}>₿</Text>
            </View>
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

export default CampaignsFinance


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
