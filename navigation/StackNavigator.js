import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet } from 'react-native';
import AddAddresScreen from '../screens/AddAddressScreen';
import AddresScreen from "../screens/AddressScreen";
import CartScreen from '../screens/CartScreen';
import ConfrimationScreen from '../screens/ConfrimationScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import OrderScreen from '../screens/OrderScreen';
import ProductInfoScreen from '../screens/ProductInfoScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RegisterScreen from '../screens/RegisterScreen';
const StackNavigator = () => {
  const Stack = createNativeStackNavigator();
  const Tab = createBottomTabNavigator();
  function BottomTabs() {
    return (
      <Tab.Navigator >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: "Home",
            tabBarLabelStyle: { color: "#008E97" },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <FontAwesome name="home" size={24} color="#008E97" />
              ) : (
                <AntDesign name="home" size={24} color="black" />)
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarLabel: "Profile",
            tabBarLabelStyle: { color: "#008E97" },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Ionicons name="person" size={24} color="#008E97" />
              ) : (
              <Ionicons name="person-outline" size={24} color="black" />)
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarLabel: "Cart",
            tabBarLabelStyle: { color: "#008E97" },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <MaterialIcons name="shopping-cart" size={24} color="#008E97" />
              ) : (
              <AntDesign name="shoppingcart" size={24} color="black" />)
          }}
        />
      </Tab.Navigator>
    )
  }
  return (

    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
   <Stack.Screen name="Info" component={ProductInfoScreen} options={{ headerShown: false }} />
   <Stack.Screen name="Address" component={AddAddresScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Add" component={AddresScreen} options={{ headerShown: false }} />
   <Stack.Screen name="Confirm" component={ConfrimationScreen} options={{ headerShown: false }} />
   <Stack.Screen name="Order" component={OrderScreen} options={{ headerShown: false }} />
   <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
   
   
    </Stack.Navigator>

  )
}

export default StackNavigator

const styles = StyleSheet.create({})