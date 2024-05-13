import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import SignInForm from "../LoginScreen/Login";
import SignUpForm from "../RegisterationScreen/SignUpForm";
import Home from "../HomeScreen/Home";
import TabNavigation from "./TabNavigations";
import ChatWindow from "../HomeScreen/ChatWindow";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SignIn"
        component={SignInForm}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUpForm}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={TabNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChatWindow"
        component={ChatWindow}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
