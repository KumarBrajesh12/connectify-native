import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Image,
  Keyboard,
  Modal,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import {
  Ionicons,
  AntDesign,
  MaterialIcons,
  FontAwesome5,
  Feather,
} from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";

const ChatWindow = ({ route }) => {
  const { senderId, userName } = route.params;
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const navigation = useNavigation();
  const [showSendIcon, setShowSendIcon] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [showMessageOptions, setShowMessageOptions] = useState(false);
  const [messageToEdit, setMessageToEdit] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedMessageText, setEditedMessageText] = useState("");
  const flatListRef = useRef(null);


  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const accessToken = await AsyncStorage.getItem("accessToken");
        if (accessToken) {
          const response = await axios.get(
            `http://192.168.0.151:8000/conversations/${senderId}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );
          setMessages(response.data);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [senderId]);

  const handleSendMessage = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      if (accessToken) {
        const response = await axios.post(
          `http://192.168.0.151:8000/conversations/send-message`,
          {
            receiver: senderId,
            content: messageText,
            file: null,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        setMessages((prevMessages) => [...prevMessages, response.data]);

        setMessageText("");
        setShowSendIcon(false);
        Keyboard.dismiss();
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };
  const handleInputFocus = () => {
    flatListRef.current.scrollToEnd({ animated: true });
  };
  const handleEdit = (item) => {
    setMessageToEdit(item);
    setEditedMessageText(item.content);
    setShowEditModal(true);
  };

  const handleUpdateMessage = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      if (accessToken && messageToEdit) {
        await axios.put(
          `http://192.168.0.151:8000/conversations/${messageToEdit._id}`,
          {
            content: editedMessageText,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        setMessages((prevMessages) =>
          prevMessages.map((message) =>
            message._id === messageToEdit._id
              ? { ...message, content: editedMessageText }
              : message
          )
        );
        setMessageToEdit(null);
        setEditedMessageText("");
        setShowEditModal(false);
      }
    } catch (error) {
      console.error("Error updating message:", error);
    }
  };

  const handleDeleteMessage = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      if (accessToken && messageToDelete) {
        await axios.delete(
          `http://192.168.0.151:8000/conversations/${messageToDelete._id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        setMessages((prevMessages) =>
          prevMessages.filter((message) => message._id !== messageToDelete._id)
        );
        setMessageToDelete(null);
        setShowMessageOptions(false);
        setMessageToEdit(null);
        setShowEditModal(false);
      }
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  const onChangeText = (text) => {
    setMessageText(text);
    setShowSendIcon(text.trim().length > 0);
  };

  const handleMessageOptions = (item) => {
    setMessageToDelete(item);
    setShowMessageOptions(true);
  };

  const handleCloseMessageOptions = () => {
    setMessageToDelete(null);
    setShowMessageOptions(false);
    setMessageToEdit(null);
    setShowEditModal(false);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { marginTop: 24 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Image
          source={{ uri: "https://via.placeholder.com/40" }}
          style={styles.profilePic}
        />
        <View style={styles.headerDetails}>
          <Text style={styles.userName}>{userName}</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity>
            <Entypo name="video-camera" size={24} color="black" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons
              name="call"
              size={24}
              color="black"
              style={{ marginLeft: 16 }}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <MaterialIcons
              name="more-vert"
              size={24}
              color="#333"
              style={{ marginLeft: 16 }}
            />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
  data={messages}
  renderItem={({ item }) => (
    <TouchableOpacity
      onLongPress={() => handleMessageOptions(item)}
      delayLongPress={500}
    >
      <View
        style={[
          styles.messageContainer,
          item.sender === senderId ? styles.senderMessage : styles.receiverMessage,
        ]}
      >
        <Text style={styles.message}>{item.content}</Text>
      </View>
    </TouchableOpacity>
  )}
  keyExtractor={(item) => item._id}
  contentContainerStyle={styles.messageList}
  getItemLayout={(data, index) => ({
    length: 100,
    offset: 100 * index,
    index,
  })}
  initialScrollIndex={messages.length > 0 ? messages.length - 1 : null}
  initialNumToRender={1}
  ref={flatListRef}
/>

      <Modal
        visible={showMessageOptions}
        transparent
        onRequestClose={handleCloseMessageOptions}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={handleCloseMessageOptions}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => handleEdit(messageToDelete)}
            >
              <MaterialIcons name="edit" size={24} color="#333" />
              <Text style={styles.modalOptionText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={handleDeleteMessage}
            >
              <MaterialIcons name="delete" size={24} color="#333" />
              <Text style={styles.modalOptionText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption}>
              <MaterialIcons name="emoji-emotions" size={24} color="#333" />
              <Text style={styles.modalOptionText}>Emoji</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption}>
              <MaterialIcons name="add" size={24} color="#333" />
              <Text style={styles.modalOptionText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption}>
              <Feather name="more-horizontal" size={24} color="#333" />
              <Text style={styles.modalOptionText}>More</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
  visible={showEditModal}
  transparent
  onRequestClose={() => setShowEditModal(false)}
>
  <TouchableOpacity
    style={styles.modalOverlay}
    onPress={() => setShowEditModal(false)}
  >
    <View style={styles.editModalContainer}>
      <TextInput
        style={styles.editInput}
        value={editedMessageText}
        onChangeText={setEditedMessageText}
        multiline
        autoFocus // Automatically focus the input field
        placeholder="Edit your message..."
      />
      <View style={styles.editModalButtons}>
        <TouchableOpacity
          style={[styles.editModalButton, styles.updateButton]}
          onPress={handleUpdateMessage}
        >
          <Text style={styles.editModalButtonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.editModalButton, styles.cancelButton]}
          onPress={() => setShowEditModal(false)}
        >
          <Text style={styles.editModalButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
</Modal>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={messageText}
            onChangeText={onChangeText}
            onFocus={handleInputFocus}
          />
          <TouchableOpacity style={styles.iconEmoji}>
            <MaterialIcons name="emoji-emotions" size={24} color="black" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconAttachFile}>
            <MaterialIcons name="attach-file" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconCamera}>
            <AntDesign name="camera" size={24} color="#333" />
          </TouchableOpacity>
        </View>
        {showSendIcon ? (
          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSendMessage}
          >
            <MaterialIcons name="send" size={24} color="white" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.voiceButton}>
            <MaterialIcons name="keyboard-voice" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  backButton: {
    marginRight: 16,
  },
  headerDetails: {
    flex: 1,
    marginLeft: 8,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  messageList: {
    paddingVertical: 16,
  },
  messageContainer: {
    backgroundColor: "#f0f0f0",
    padding: 12,
    marginHorizontal:10,
    borderRadius: 8,
    marginBottom: 8,
    alignSelf: "flex-start",
    maxWidth: "80%",
  },
  message: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  input: {
    flex: 1,
    marginHorizontal: 2,
    padding: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 16,
    paddingRight: 60,
    paddingLeft: 40,
  },
  iconEmoji: {
    position: "absolute",
    left: 10,
    zIndex: 1,
  },
  iconAttachFile: {
    position: "absolute",
    right: 40,
    zIndex: 1,
  },
  iconCamera: {
    position: "absolute",
    right: 10,
    zIndex: 1,
  },
  sendButton: {
    backgroundColor: "#8e24aa",
    padding: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  voiceButton: {
    backgroundColor: "#8e24aa",
    padding: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  modalOptionText: {
    marginLeft: 8,
    fontSize: 16,
  },
  editModalContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    maxHeight: "80%",
  },
  editInput: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    padding: 8,
    marginBottom: 26,
    textAlignVertical: "top",
    minHeight: 60, // Set a minimum height for the input field
  },
  editModalButtons: {
    marginBottom: 46,
    flexDirection: "row",
    justifyContent: "space-between", // Adjust button spacing
  },
  editModalButton: {
    flex: 1, // Make buttons expand to fill available space
    marginHorizontal: 8, // Add horizontal margin between buttons
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  updateButton: {
    backgroundColor: "#8e24aa",
  },
  cancelButton: {
    backgroundColor: "#aaa", // Change color to differentiate from update button
  },
  senderMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#948F8F",
    color: "#0EB785",
  },
  receiverMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#0EB785",
    color: "#f0f0f0",
  }
  
  
});

export default ChatWindow;