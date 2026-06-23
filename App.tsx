import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'


import LoginScreen from './src/Screens/LoginScreen'
import SplashScreen from './src/Screens/SplashScreen'
import SignupScreen from './src/Screens/SignupScreen'
import HomeScreen from './src/Screens/HomeScreen'
import Navbar from './src/Screens/Navbar'
import campaign from './src/Screens/Campaign'
import Navbar2 from './src/Screens/Navbar2'
import MyCampaignScreen from './src/Screens/MyCampaignScreen'
import AddButton from './src/Screens/AddButton'
import Notification2 from './src/Screens/Notification2'
import UserProfile from './src/Screens/UserProfile'
import CampaignGallery from './src/Screens/CampaignGallery'
import CampaignFinance from './src/Screens/CampaignFinance'
import CampaignDisconnectWallet from './src/Screens/CampaignDisconnectWallet'
import CampaignDetail from './src/Screens/CampaignDetail'
import ThankYouScreen from './src/Screens/ThankYouScreen'
import NotificationScreen from './src/Screens/NotificationScreen'
import CampaignSingleDetails from './src/Screens/CampaignSingleDetails'
import SettingScreen from './src/Screens/SettingScreen'
import EditAbleScreen from './src/Screens/EditAbleScreen'
import ProfileScreen from './src/Screens/ProfileScreen'
import CreateCampaignProfile from './src/Screens/CreateCampaignProfile'
import DonationDone from './src/Screens/DonationDone'
import DonationDetail from './src/Screens/DonationDetail'

const Stack = createNativeStackNavigator()

const App = () => {
  return (

    <NavigationContainer>

      <Stack.Navigator screenOptions={{ headerShown: false }} >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="Navbar" component={Navbar} />
        <Stack.Screen name="campaign" component={campaign} />
        <Stack.Screen name="Navbar2" component={Navbar2} />
        <Stack.Screen name="MyCampaignScreen" component={MyCampaignScreen} />
        <Stack.Screen name="AddButton" component={AddButton} />
        <Stack.Screen name="Notification2" component={Notification2} />
        <Stack.Screen name="UserProfile" component={UserProfile} />
        <Stack.Screen name="CampaignGallery" component={CampaignGallery} />
        <Stack.Screen name="CampaignFinance" component={CampaignFinance} />
        <Stack.Screen name="CampaignDisconnectWallet" component={CampaignDisconnectWallet} />
        <Stack.Screen name="CampaignDetail" component={CampaignDetail} />
        <Stack.Screen name="ThankYouScreen" component={ThankYouScreen} />
        <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
        <Stack.Screen name="CampaignSingleDetails" component={CampaignSingleDetails} />
        <Stack.Screen name="SettingScreen" component={SettingScreen} />
        <Stack.Screen name="EditAbleScreen" component={EditAbleScreen} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="CreateCampaignProfile" component={CreateCampaignProfile} />
        <Stack.Screen name="DonationDone" component={DonationDone} />
        <Stack.Screen name="DonationDetail" component={DonationDetail} />
      </Stack.Navigator>

    </NavigationContainer>



  )
}

export default App