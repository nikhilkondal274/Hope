import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Campaign from '../Screens/Campaign';
import MyCampaignScreen from '../Screens/MyCampaignScreen';
import AddButton from '../Screens/AddButton';
import Notification2 from '../Screens/Notification2';
import UserProfile from '../Screens/UserProfile';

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
          backgroundColor: '#1E3A8A',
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
        <Image
          source={require('../assets/AddBtn.png')}
          style={{ width: 25, height: 25, tintColor: '#fff' }}
        />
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

        tabBarStyle: {
          position: 'absolute',
          height: 70,
          paddingBottom: 0,
          paddingTop: 5,
          elevation: 5,
        },

        tabBarIcon: ({ size, color }) => {
          let icon;

          if (route.name === 'Home') {
            icon = require('../assets/Home.png');
          } else if (route.name === 'MyCampaignScreen') {
            icon = require('../assets/MyCampaign.png');
          } else if (route.name === 'Notification') {
            icon = require('../assets/Notific.png');
          } else if (route.name === 'UserProfile') {
            icon = require('../assets/profile.png');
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
      <Tab.Screen name="MyCampaignScreen" component={MyCampaignScreen} />

      <Tab.Screen
        name="AddButton"
        component={AddButton}
        options={{ tabBarButton: props => <CustomAddButton {...props} /> }}
      />
      <Tab.Screen name="Notification" component={Notification2} />
      <Tab.Screen name="UserProfile" component={UserProfile} />
    </Tab.Navigator>
  );
};

export default Navbar2;
