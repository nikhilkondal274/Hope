import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Campaign from '../Screens/Campaign';
import MyCampaignScreen from '../Screens/MyCampaignScreen';
import AddButton from '../Screens/AddButton';
import Notification2 from '../Screens/Notification2';
import UserProfile from '../Screens/UserProfile';
import HopeHomeOne from '../assets/HopeHomeOne.svg';
import HopeHomeTwo from '../assets/HopeHomeTwo.svg';
import BlueDonation from '../assets/BlueDonation.svg';
import HopeDonation from '../assets/HopeDonation.svg';
import BlueBell from '../assets/BlueBell.svg';
import HopeBell from '../assets/HopeBell.svg';
import BlueUser from '../assets/BlueUser.svg';
import HopeUser from '../assets/HopeUser.svg';
import Icon from '../assets/Plus.svg';






const CustomAddButton = ({ onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        top: -30,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 30,
          backgroundColor: '#4573f2',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.3,
          shadowRadius: 5,
          elevation: 5,
          marginTop: 40,
        }}
      >
        <Icon width={16} height={16} />
      </View>
    </TouchableOpacity>
  );
};

const Navbar2 = () => {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1E3A8A',
        tabBarInactiveTintColor: '#7C7C7C',
        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          position: 'absolute',
          height: 70,
          paddingBottom: 0,
          paddingTop: 5,
          elevation: 5,
        },

        tabBarIcon: ({ size, color, focused }) => {
          let icon;

          if (route.name === 'Home') {
            return focused 
                        ? <HopeHomeTwo width={24} height={24} />
                         : <HopeHomeOne width={24} height={24} />;

          } else if (route.name === 'MyCampaign') {
            return focused
                        ? <BlueDonation width={24} height={24} />
                        : <HopeDonation width={24} height={24} />;

          } else if (route.name === 'Notification') {
            return focused
                        ? <BlueBell width={24} height={24} style={{ tintColor: color }} />
                        : <HopeBell width={24} height={24} style={{ tintColor: color }} />;

          } else if (route.name === 'User') {
          return focused
                        ? <BlueUser width={24} height={24} style={{ tintColor: color }} />
                        : <HopeUser width={24} height={24} style={{ tintColor: color }} />;

          } else if (route.name === 'AddButton') {
            return null;
          }

          return (
            <Image
              source={icon}
              style={{ width: size, height: size, tintColor: color }}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Campaign} />
      <Tab.Screen name="MyCampaign" component={MyCampaignScreen} />

      <Tab.Screen
        name="AddButton"
        component={AddButton}
        options={{ tabBarButton: props => <CustomAddButton {...props} /> }}
      />
      <Tab.Screen name="Notification" component={Notification2} />
      <Tab.Screen name="User" component={UserProfile} />
    </Tab.Navigator>
  );
};

export default Navbar2;
