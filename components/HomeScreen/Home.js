import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Header from "./Header";
import ChatScreen from "./ChatScreen";
import { ScrollView } from "react-native-virtualized-view";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const getUserData = async () => {
      try {
        const userDataString = await AsyncStorage.getItem("userData");
        if (userDataString) {
          const userData = JSON.parse(userDataString);
          setUserData(userData);
        }
      } catch (error) {
        console.error("Error retrieving user data:", error);
      }
    };

    getUserData();
  }, []);

  // console.log(userData); // Check if userData is properly logged

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Header userData={userData} />
      <ScrollView style={{ flex: 1 }}>
        <ChatScreen />
      </ScrollView>
    </View>
  );
}