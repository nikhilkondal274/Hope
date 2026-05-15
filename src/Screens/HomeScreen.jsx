import { View, Text, Image, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import React, { Activity, useEffect, useState } from 'react';
import DonationCard from '../components/DonationCard';
import { useNavigation } from '@react-navigation/native';
import HopeBell from '../assets/HopeBell.svg';
import Bttcc from '../assets/Bttcc.svg';
import BBinn from '../assets/BBinn.svg';
import Eth from '../assets/Eth.svg';
import auth from "@react-native-firebase/auth";
import SearchBar from '../components/SearchBar';
import firestore from '@react-native-firebase/firestore';
  


const HomeScreen = ({}) => {

  
  const [selected, setSelected] = useState('donor');
  const navigation = useNavigation();
  const user = auth().currentUser;
  const [users, setUsers] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);



  useEffect(() => {
    const unsubscribe = firestore()
    .collection('campaigns')
    .orderBy('createdAt', 'desc')
    .onSnapshot(
      snapshot => {
        const campaignList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCampaigns(campaignList);
        setLoading(false);
      },
      error => {
        console.log('Campaign fetch error:', error);
        setLoading(false);
      },
    );
    return () => unsubscribe();
  }, []);


  const renderCampaign = ({item}) => {
  return (
    <TouchableOpacity style={Styles.cardThree}>

      {item.gallery?.images?.[0] ? (
        <Image
          source={{uri: item.gallery.images[0]}}
          style={Styles.imageIcon}
        />
      ) : null}

      <Text style={Styles.titleNew}>
        {item.information?.name || 'No title'}
      </Text>
 
      <Text style={Styles.description}>
        {item.information?.description || 'No description'}
      </Text>

      <View style={Styles.row}>
        <Text style={Styles.amounts}>
          ₹{item.amount || '0'}
        </Text>

        <Text style={Styles.status}>
          {item.status || 'Active'}
        </Text>
      </View>

    </TouchableOpacity>
  );
};


  if (loading) {
    return(
      <View style={Styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }





  const cryptoData = [
    {
      id: '1',
      name: 'Bitcoin',
      short: 'BTC',
      value: '0.00014',
      price: '$15',
      icon: Bttcc,
    },
    {
      id: '2',
      name: 'Binance',
      short: 'BNB',
      value: '843.00',
      price: '$8,291',
      icon: BBinn,
    },
    {
      id: '3',
      name: 'Ethereum',
      short: 'ETH',
      value: '648.973',
      price: '$28,291',
      icon: Eth,
    },
  ];




 



  
  


  return (
    <View style={Styles.container}>
      <View style={Styles.upperArea}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: '6' }}>

          <TouchableOpacity onPress={() => navigation.navigate('ProfileScreen')} style={Styles.bellIcon}>
          {user?.photoURL && ( <Image source={{ uri: user.photoURL }} style={{ width: 36, height: 36, borderRadius: 25 }} /> )}
          </TouchableOpacity>
          
          <View style={Styles.leftContent}>
            <Text style={{ fontSize: 10, fontWeight: 400, color: '#919191' }}>
              Welcome
            </Text>
            <Text style={{ fontSize: 11, fontWeight: 700 }}>{user?.displayName}</Text>
          </View>
        </View>

        <View style={Styles.rightContent}>
          <Text style={{ fontSize: 11, fontWeight: 400, color: '#919191' }}>
            View As
          </Text>

          <View style={Styles.toggleContainer}>
            <TouchableOpacity
              style={[
                Styles.donorBtn,
                selected === 'donor' && Styles.activeBtn,
              ]}
              onPress={() => setSelected('donor')}
            >
              <Text
                style={[
                  Styles.donorText,
                  selected === 'donor' && Styles.activeText,
                ]}
              >
                Donor
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                Styles.donorBtn,
                selected === 'campaign' && Styles.activeBtn,
              ]}
              onPress={() => {setSelected('campaign')
                navigation.navigate('campaign')
              }} 
            >
              <Text
                style={[
                  Styles.donorText,
                  selected === 'campaign' && Styles.activeText,
                ]}
              >
                campaign
              </Text>
            </TouchableOpacity>
          </View>

          <View style={Styles.bellIcon}>
            <HopeBell width={18} height={18} />
          </View>
        </View>
      </View>

      

      <View>
        <SearchBar onResults={setUsers} />
        <FlatList
            data={users.filter(item=> item && item.id && item.name)}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <View  style={{borderRadius: 8, backgroundColor: '#fff', padding: 12, marginTop: 14}}>
                <Text>{item.name}</Text>
                <Text>{item.email}</Text>
                <Text>{item.phone}</Text>
                <Text>{item.role}</Text>
              </View>
            )}
          />
      </View>


      <ScrollView showsVerticalScrollIndicator={false}> 
      <View style={Styles.frame}>
        
        <Image
          source={require('../assets/frame.png')}
          style={{ width: '100%', height: 160, marginTop: 10, borderRadius: 8 }}
        />

        <View style={Styles.frameContent}>
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 14 }}>
            Support a Cause That Matters
          </Text>
          <Text style={{ color: 'white', fontSize: 9 }}>
            Discover campaigns that need your help today.
          </Text>
        </View>

        <TouchableOpacity
          style={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            backgroundColor: '#06BFD4',
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 5,
          }}
        >
          <Text style={{ color: 'white', fontSize: 10, fontWeight: '600' }}>
            Donate Now
          </Text>
        </TouchableOpacity>
      </View>

      <View style={Styles.totalSpend}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>
          Total Spend Overview
        </Text>

        {/* <View style={{flexDirection:"row",gap:8, marginTop: 10}}>
            <BitcoinCard />
            <BitcoinCard />
            <BitcoinCard />
          </View> */}

        <FlatList
          data={cryptoData}
          horizontal
          keyExtractor={item => item.id}
          renderItem={({ item }) => {
              const Icon = item.icon;

            return(

            <View style={Styles.card}>
              <View style={Styles.rowTwo}>

                <View style={{width:36, height:36, backgroundColor:"#1e3b8a", borderRadius:6, justifyContent:"center", alignItems:"center", marginRight:10}}>
                <Icon height={18} width={20} />
                </View>

                <View style={{marginRight:24}} >
                  <Text style={Styles.title}>{item.name}</Text>
                  <Text style={Styles.subtitle}>{item.short}</Text>
                </View>
              </View>

              <Text style={Styles.amount}>{item.value}</Text>
              <Text style={Styles.price}>{item.price}</Text>
            </View>
            );
          }}
        />


      </View>

          <View style={Styles.spendingDonation}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>
          Top 5 spending donations
        </Text>

        <DonationCard  />
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>
        <DonationCard/>



      </View>

          <View style={Styles.containerTwo}>
      <Text style={Styles.heading}>Campaigns</Text>

      <FlatList
        data={campaigns}
        keyExtractor={item => item.id}
        renderItem={renderCampaign}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 10}}
        ListEmptyComponent={
          <Text style={Styles.emptyText}>No campaigns available</Text>
        }
      />
       </View>
          

      </ScrollView>

    </View>
  );
};

export default HomeScreen;

const Styles = {
  container: {
    flex: 1,
    padding: 20,
  },

  leftContent: {
    flexDirection: 'column',
  },

  upperArea: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    gap: 10,
  
  },

  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  bellIcon: {
    borderRadius: 50,
    borderColor: '#cacbcb',
    borderWidth: 0.5,
    height: 36,
    width: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchBar: {
    flexDirection: 'row',
    height: 45,
    borderColor: '#C3C3C3',
    borderWidth: 0.5,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginTop: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom:12,
  },

  toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderRadius: 30,
    padding: 2,
    alignSelf: 'center',
    backgroundColor: '#1e3b8a18',
  },
  donorBtn: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 25,
  },

  activeBtn: {
    backgroundColor: '#1E3A8A',
  },

  donorText: {
    color: '#2E4DA7',
    fontWeight: '500',
    fontSize: 12,
  },

  activeText: {
    color: 'white',
    fontSize: 12,
  },

  frame: {
    position: 'relative',
    gap: 20,
  },

  frameContent: {
    position: 'absolute',
    paddingVertical: 8,
    paddingHorizontal: 15,
    bottom: 12,
  },

card:{
    width:140,
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginRight:10,
    marginTop:14,
  },

  row:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:15
  },

  icon:{
    width:36,
    height:36,
    marginRight:10,
    resizeMode:"contain",
  },

  title:{
    fontSize:14,
    fontWeight:"600"
  },

  subtitle:{
    color:"#888",
    fontSize:12,
  },

  amount:{
    fontSize:14,
    fontWeight:"semibold",
    marginTop:14,
  },

  price:{
    color:"#888"
  },

  cardOne:{
    width:350,
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginRight:10,
    marginTop:14,
  },

    rowOne:{
    flexDirection:"column",
    alignItems:"center",
    marginBottom:15
  },

  containerTwo:{
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    marginTop:20,
    borderRadius: 8,
    marginBottom: 60,
  },

    heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: '#111',
  },

  cardThree:{
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
    
  },

  image: {
    width: '100%',
    height: 170,
    borderRadius: 12,
    marginBottom: 12,
  },

  titleNew: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 6,
  },
  rowTwo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 0,
  },

  amounts: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E88E5',
  },

  status: {
    fontSize: 13,
    color: 'green',
    fontWeight: '600',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#777',
  },
  

};
