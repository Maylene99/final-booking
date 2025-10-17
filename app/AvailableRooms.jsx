import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

const rooms = [
  {
    id: 1,
    name: "Bai Hotels Cebu",
    price: 2500,
    image: require("../assets/images/hotel1.jpg"), // ✅ Local image
    description: "A cozy room with modern interior and a beautiful city view.",
  },
  {
    id: 2,
    name: "Mactan Hotels Cebu",
    price: 4500,
    image: require("../assets/images/hotel2.jpg"), // ✅ Replace with your second local image
    description: "Spacious suite with a private balcony and elegant decor.",
  },
  {
    id: 3,
    name: "Raddison Blu Hotels Cebu",
    price: 3800,
    image: require("../assets/images/hotel3.jpg"), // ✅ Replace with your third local image
    description: "Perfect for families, complete with two queen beds and a sofa.",
  },
  {
    id: 4,
    name: "Five- Star Hotels Cebu",
    price: 2500,
    image: require("../assets/images/hotel1.jpg"), // ✅ Local image
    description: "A cozy room with modern interior and a beautiful city view.",
  },
  {
    id: 5,
    name: "Luxury Hotels Cebu",
    price: 2500,
    image: require("../assets/images/hotel1.jpg"), // ✅ Local image
    description: "A cozy room with modern interior and a beautiful city view.",
  },
];

export default function AvailableRooms() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🏨 Available Rooms</Text>

      {rooms.map((room) => (
        <View key={room.id} style={styles.card}>
          <View style={styles.imageContainer}>
            <Image source={room.image} style={styles.image} resizeMode="cover" />
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{room.name}</Text>
            <Text style={styles.price}>₱{room.price}/night</Text>
            <Text style={styles.desc}>{room.description}</Text>

            <TouchableOpacity
              style={styles.bookButton}
              onPress={() =>
                router.push({ pathname: "/BookingForm", params: { roomType: room.name } })
              }
            >
              <Text style={styles.bookText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 25,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eaeaea",
  },
  image: {
    width: "95%",
    height: 500,
    borderRadius: 15,
    marginVertical: 10,
  },
  info: {
    padding: 15,
    alignItems: "center",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  price: {
    color: "#007AFF",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 8,
  },
  desc: {
    color: "#555",
    textAlign: "center",
    marginBottom: 15,
  },
  bookButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  bookText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});
