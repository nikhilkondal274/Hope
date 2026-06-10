import React from "react";
import { View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../Screens/HomeScreen";
import ExploreScreen from "../Screens/ExploreScreen";
import DonationScreen from "../Screens/DonationScreen";
import NotificationScreen from "../Screens/NotificationScreen";
import ProfileScreen from "../Screens/ProfileScreen";
import HopeSearch from '../assets/HopeSearch.svg';
import HopeDonation from '../assets/HopeDonation.svg';
import HopeBell from '../assets/HopeBell.svg';
import HopeUser from '../assets/HopeUser.svg' ;
import BlueSearch from '../assets/BlueSearch.svg';
import BlueDonation from '../assets/BlueDonation.svg';
import BlueBell from '../assets/BlueBell.svg';
import BlueUser from '../assets/BlueUser.svg';
import HopeHomeOne from '../assets/HopeHomeOne.svg';
import HopeHomeTwo from '../assets/HopeHomeTwo.svg';




const Tab = createBottomTabNavigator();

export default function Navbar() {


 

  return (

    <Tab.Navigator 
    
    screenOptions={({route}) => ({
      headerShown:false,
      tabBarActiveTintColor:'#1E3A8A',
      tabBarInactiveTintColor:'#7C7C7C',
      tabBarHideOnKeyboard: true,

      tabBarStyle: {
          position: 'absolute',
          height: 60,
          paddingBottom: 0,
          paddingTop: 5,
          elevation: 5,
          
        },

        tabBarIcon: ({size, color, focused}) => {

          let icon;

          if(route.name === "Home"){
            return focused 
            ? <HopeHomeTwo width={24} height={24} />
             : <HopeHomeOne width={24} height={24} />;
      
          }

          if(route.name === "Explore"){
            return focused
            ? <BlueSearch width={24} height={24} />
            : <HopeSearch width={24} height={24} />; 
          }

          if(route.name === "Donation"){
            return focused
            ? <BlueDonation width={24} height={24} />
            : <HopeDonation width={24} height={24} />;
          }

          if(route.name === "Notification"){
            return focused
            ? <BlueBell width={24} height={24} style={{ tintColor: color }} />
            : <HopeBell width={24} height={24} style={{ tintColor: color }} />;
          }

          if(route.name === "Profile"){
            return focused
            ? <BlueUser width={24} height={24} style={{ tintColor: color }} />
            : <HopeUser width={24} height={24} style={{ tintColor: color }} />;
          }

          return null;
        },
      })}
    
    >

      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Donation" component={DonationScreen} />
      <Tab.Screen name="Notification" component={NotificationScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
       

    </Tab.Navigator>

  );
}