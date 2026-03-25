




import React from "react";
import { Image, color } from 'react-native'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../Screens/HomeScreen";
import ExploreScreen from "../Screens/ExploreScreen";
import DonationScreen from "../Screens/DonationScreen";
import NotificationScreen from "../Screens/NotificationScreen";
import ProfileScreen from "../Screens/ProfileScreen";



const Tab = createBottomTabNavigator();

export default function Navbar() {
  return (

    <Tab.Navigator 
    
    screenOptions={({route}) => ({
      headerShown:false,
      tabBarActiveTintColor:'#1E3A8A',
      tabBarInactiveTintColor:'#7C7C7C',

      tabBarStyle: {
          position: 'absolute',
          height: 70,
          paddingBottom: 0,
          paddingTop: 5,
          elevation: 5,
        },

        tabBarIcon: ({size, color}) => {

          let icon;

          if(route.name === "Home"){
            icon = require("../assets/Home.png");
          }

          if(route.name === "Explore"){
            icon = require("../assets/Search1.png");
          }

          if(route.name === "Donation"){
            icon = require("../assets/donation.png");
          }

          if(route.name === "Notification"){
            icon = require("../assets/Bell.png");
          }

          if(route.name === "Profile"){
            icon = require("../assets/profile.png");
          }

          return (
            <Image
              source={icon}
              style={{width:size,height:size, tintColor:color}}/>
          );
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