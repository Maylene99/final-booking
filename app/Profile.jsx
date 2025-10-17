import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter, Link } from "expo-router"; // ✅ Added Link

export default function Profile() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState(null);
  const [editing, setEditing] = useState(false);
  const router = useRouter();

  // Load saved profile info
  useEffect(() => {
    const loadProfile = async () => {
      const savedName = await AsyncStorage.getItem("name");
      const savedBio = await AsyncStorage.getItem("bio");
      const savedEmail = await AsyncStorage.getItem("email");
      const savedPhoto = await AsyncStorage.getItem("photo");

      if (savedName) setName(savedName);
      if (savedBio) setBio(savedBio);
      if (savedEmail) setEmail(savedEmail);
      if (savedPhoto) setPhoto(savedPhoto);
    };
    loadProfile();
  }, []);

  // Pick profile photo
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setPhoto(uri);
      await AsyncStorage.setItem("photo", uri);
    }
  };

  // Save profile info
  const saveProfile = async () => {
    await AsyncStorage.setItem("name", name);
    await AsyncStorage.setItem("bio", bio);
    await AsyncStorage.setItem("email", email);
    Alert.alert("✅ Profile Updated", "Your changes have been saved!");
    setEditing(false);
  };

  // Logout function
  const handleLogout = async () => {
    await AsyncStorage.clear(); // Clear all saved user data
    Alert.alert("👋 Logged Out", "You have been logged out successfully!");
    router.replace("/signup"); // Go back to signup screen
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileContainer}>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={
              photo ? { uri: photo } : require("../assets/images/picture.jpg")
            }
            style={styles.profilePic}
          />
          <View style={styles.cameraIcon}>
            <Ionicons name="camera" size={20} color="white" />
          </View>
        </TouchableOpacity>

        {editing ? (
          <>
            <TextInput
              style={styles.input}
              value={name}
              placeholder="Your Name"
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              value={email}
              placeholder="Email Address"
              onChangeText={setEmail}
            />
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={bio}
              placeholder="Write something about yourself..."
              onChangeText={setBio}
              multiline
            />
            <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
              <Ionicons name="save" size={20} color="white" />
              <Text style={styles.saveText}>Save Profile</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.name}>{name || "Your Name"}</Text>
            <Text style={styles.email}>{email || "example@email.com"}</Text>
            <Text style={styles.bio}>
              {bio || "Tap edit to personalize your profile."}
            </Text>

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setEditing(true)}
            >
              <Ionicons name="pencil" size={20} color="white" />
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="white" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    paddingVertical: 30,
  },
  profileContainer: {
    backgroundColor: "white",
    width: "90%",
    borderRadius: 20,
    alignItems: "center",
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#007AFF",
    borderRadius: 20,
    padding: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
  },
  editText: {
    color: "white",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "600",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff3b30",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 10,
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "600",
  },
  input: {
    width: "100%",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28a745",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  saveText: {
    color: "white",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "600",
  },
  // 🏨 New styles for the Available Rooms button
  roomsBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginTop: 15,
  },
  roomsText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
