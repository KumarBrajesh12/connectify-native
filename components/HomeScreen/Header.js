import React from 'react';
import { Text, View, Image, StyleSheet, TextInput } from 'react-native';
import Colors from '../../utils/Colors';
import { Ionicons, Entypo } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';

export default function Header({ userData }) {
  const { username, email } = userData || {};

  return (
    <View style={styles.container}>
      <View style={styles.mainContainer}>
        <View style={styles.profileContainer}>
          <Image source={''} style={styles.userImage} />
          <View>
            <Text style={{ color: Colors.WHITE }}>Welcome,</Text>
            <Text style={{ color: Colors.WHITE, fontSize: 15 }}>{username}</Text>
          </View>
        </View>
        <View style={styles.iconsContainer}>
          <Ionicons name="camera-sharp" size={24} style={styles.icon} />
          <Entypo name="dots-three-vertical" size={24} style={styles.icon} />
        </View>
      </View>
      <View style={styles.searchBarContainer}>
        <TextInput placeholder="search..." style={styles.textInput} />
        <FontAwesome
          name="search"
          size={24}
          style={styles.searchBtn}
          color={Colors.PRIMARY}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: Colors.PRIMARY,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  userImage: {
    width: 45,
    height: 45,
    borderRadius: 99,
    backgroundColor:'white'
  },
  profileContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  mainContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textInput:{
    padding:7,
    paddingHorizontal:16,
    backgroundColor:Colors.WHITE,
    borderRadius:8,
    width:'85%',
    fontSize:16
  },
  searchBarContainer:{
    marginTop:15,
    display: "flex",
    flexDirection: "row",
    gap:10,
    marginBottom:10
  },
  searchBtn:{
    backgroundColor:Colors.WHITE,
    padding:10,
    borderRadius:8
  },
  iconsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    color: Colors.WHITE,
    marginLeft: 10, // Adjust the margin as needed
  },
});
