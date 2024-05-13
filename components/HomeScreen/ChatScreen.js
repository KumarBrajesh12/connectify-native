// ChatScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet,TouchableOpacity, FlatList, Image } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const ChatCard = ({ chatData }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.chatCard}
      onPress={() => navigation.navigate('ChatWindow', { senderId: chatData.senderId ,userName:chatData.userName})}
    >
      <Image
        source={{ uri: chatData.profilePic || 'https://via.placeholder.com/50' }}
        style={styles.profilePic}
      />
      <View style={styles.chatInfo}>
        <Text style={styles.name}>{chatData.userName}</Text>
        <Text style={styles.lastMessage}>{chatData.senderId}</Text>
      </View>
    </TouchableOpacity>
  );
};

const ChatScreen = () => {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const accessToken = await AsyncStorage.getItem('accessToken');
        if (accessToken) {
          const response = await axios.get('http://192.168.0.151:8000/conversations', {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          setConversations(response.data);
        }
      } catch (error) {
        console.error('Error fetching conversations:', error);
      }
    };

    fetchConversations();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={conversations}
        renderItem={({ item }) => <ChatCard chatData={item} />}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'black',
  },
  chatInfo: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  lastMessage: {
    fontSize: 14,
    color: '#555',
  },
});

export default ChatScreen;