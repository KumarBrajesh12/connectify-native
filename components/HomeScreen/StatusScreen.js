import React from 'react';
import { View, FlatList, StyleSheet, Image, Text } from 'react-native';
import Colors from '../../utils/Colors';

const StatusItem = ({ item }) => (
  <View style={styles.statusItem}>
    <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
    <View style={styles.statusInfo}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.statusText}>{item.statusText}</Text>
    </View>
  </View>
);

const StatusScreen = () => {
  const myStatusData = [
    {
      id: 1,
      name: 'Your Name',
      profilePic: 'https://example.com/your_profile.jpg',
      statusText: 'Your custom status text 🌟',
    },
    // Add more custom status data here
  ];

  const recentUpdatesData = [
    {
      id: 1,
      name: 'John Doe',
      profilePic: 'https://example.com/profile1.jpg',
      statusText: 'Enjoying the sunset 🌅',
    },
    {
      id: 2,
      name: 'Jane Smith',
      profilePic: 'https://example.com/profile2.jpg',
      statusText: 'On a hike 🥾',
    },
    // Add more recent updates data here
  ];

  return (
    <View style={styles.container}>
      <View style={styles.pageHeadingContainer}>
        <Text style={styles.pageHeading}>Updates</Text>
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.myStatusContainer}>
          <Text style={styles.statusHeading}>My Status</Text>
          <FlatList
            data={myStatusData}
            renderItem={({ item }) => <StatusItem item={item} />}
            keyExtractor={(item) => item.id.toString()}
          />
        </View>
        <View style={styles.recentUpdatesContainer}>
          <Text style={styles.statusHeading}>Recent Updates</Text>
          <FlatList
            data={recentUpdatesData}
            renderItem={({ item }) => <StatusItem item={item} />}
            keyExtractor={(item) => item.id.toString()}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  pageHeadingContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
    backgroundColor:Colors.PRIMARY
  },
  pageHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingLeft: 16,
    paddingTop:50,
    color: Colors.WHITE 
  },
  contentContainer: {
    flex: 1,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor:'black'
  },
  statusInfo: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 14,
    color: '#555',
  },
  statusHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingLeft: 16,
    paddingBottom: 8,
    
  },
  myStatusContainer: {
    paddingBottom: 20,
    paddingTop:20
  },
  recentUpdatesContainer: {
    paddingBottom: 20,
  },
});

export default StatusScreen;
