
// TabNavigations.js
import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { FontAwesome, MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';
import Colors from '../../utils/Colors';
import SignInForm from '../LoginScreen/Login';
import SignUpForm from '../RegisterationScreen/SignUpForm';
import { Entypo } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import ChatScreen from '../HomeScreen/ChatScreen';
import Home from '../HomeScreen/Home';
import StatusScreen from '../HomeScreen/StatusScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.PRIMARY,
      }}
    >
      <Tab.Screen
        name="Chats"
        component={Home}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color, fontSize: 12, marginTop: -7 }}>Chats</Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <Entypo name="chat" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
  name="Status"
  component={StatusScreen}
  options={{
    tabBarLabel: ({ color }) => (
      <Text style={{ color, fontSize: 12, marginTop: -7 }}>Status</Text>
    ),
    tabBarIcon: ({ color, size }) => (
      <Feather name="film" size={size} color={color} />
    ),
  }}
/>
      <Tab.Screen
        name="Call"
        component={SignUpForm}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ color: color, fontSize: 12, marginTop: -7 }}>
              Call
            </Text>
          ),
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="call" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}