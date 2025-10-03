import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
}

const contactsDemo: Contact[] = [
  {
    id: "1",
    name: "John Doe",
    phone: "123-456-7890",
    email: "john.doe@example.com",
  },
  {
    id: "2",
    name: "Jane Smith",
    phone: "098-765-4321",
    email: "jane.smith@example.com",
  },
  {
    id: "3",
    name: "Peter Jones",
    phone: "555-555-5555",
    email: "peter.jones@example.com",
  },
];

export default function ContactManager() {
  const [contacts, setContacts] = useState<Contact[]>(contactsDemo);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleAddContact = () => {
    setSelectedContact(null);
    setName("");
    setPhone("");
    setEmail("");
    setModalVisible(true);
  };

  const handleEditContact = (contact: Contact) => {
    setSelectedContact(contact);
    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email);
    setModalVisible(true);
  };

  const saveContact = async(contacts:Contact[])=>{
    try {
      await AsyncStorage.setItem("contacts", JSON.stringify(contacts));
    } catch (error) {
      console.log("có lỗi xảy ra", error);
    }
  }

  const loadContact = async()=>{
    try {
      const value = await AsyncStorage.getItem("contacts");
      if(value !== null){
        setContacts(JSON.parse(value));
      }
    } catch (error) {
      console.log("có lỗi xảy ra", error);
    }
  }

  useEffect(()=>{loadContact()}, [])

  const handleDeleteContact = (id: string) =>{
    Alert.alert("Xóa liên hệ", "Bạn có chắc chắn muốn xóa liên hệ này?", [
      {text:"Hủy"},
      {text:"Xóa", onPress:()=>{
        setContacts((prevContacts)=> prevContacts.filter((contacts)=> contacts.id !== id));
        saveContact(contacts);
      }}
    ])
  }

  const handleSaveContact = ()=>{
    if(!name || !phone){
      Alert.alert("Lỗi", "Tên và số điện thoại là bắt buộc.");
      return
    };

    if(selectedContact){
      const updatedContacts = contacts.map((contact) => contact.id === selectedContact.id ? {...contact, name, phone, email}: contact);
      saveContact(updatedContacts);
    }else{
      const newContact: Contact = {
        id: Math.random().toString(),
        name,
        phone,
        email,
      }
      const addContact = [...contacts, newContact];
      setContacts(addContact);
      saveContact(addContact);
    }
    setModalVisible(false);
  }


  const renderContactItem = ({ item }: { item: Contact }) => (<TouchableOpacity onPress={() => handleEditContact(item)}>
      <View style={styles.contactItem}>
        <View>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.contactPhone}>{item.phone}</Text>
        </View>
        <TouchableOpacity
          onPress={() => handleDeleteContact(item.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteButtonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Danh bạ</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddContact}>
          <Text style={styles.addButtonText}>Thêm mới</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={contacts}
        renderItem={renderContactItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {selectedContact ? "Sửa liên hệ" : "Thêm liên hệ mới"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Tên"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Số điện thoại"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <View style={styles.buttonContainer}>
              <Button title="Lưu" onPress={handleSaveContact} />
              <Button
                title="Hủy"
                onPress={() => setModalVisible(false)}
                color="red"
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop:30
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    padding: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  contactItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    width: 300,
  },
  contactName: {
    fontSize: 18,
    fontWeight: "600",
  },
  contactPhone: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: "#ff4444",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#007bff",
    padding: 15,
    position: "absolute",
    bottom: 30,
    right: 30,
    elevation: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "90%",
    elevation: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
});
