import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const router = useRouter();

  // 🧠 Load bookings from storage when screen opens
  useEffect(() => {
    const fetchBookings = async () => {
      const storedBookings = await AsyncStorage.getItem("bookings");
      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      }
    };
    fetchBookings();
  }, []);

  // 🗑️ Delete booking
  const deleteBooking = async (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    await AsyncStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
    Alert.alert("✅ Deleted", "The trip has been removed.");
  };

  // ✏️ Edit booking
  const editBooking = (index) => {
    router.push({ pathname: "/edit-booking", params: { index } });
  };

  // 💳 Pay Now → go to Payment screen
  const handlePayment = (booking, index) => {
    router.push({
      pathname: "/payment",
      params: { index },
    });
  };

  // 🧾 Mark as Paid (after confirmation)
  const markAsPaid = async (index) => {
    const updatedBookings = [...bookings];
    updatedBookings[index].paid = true;
    await AsyncStorage.setItem("bookings", JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📌 My Bookings</Text>

      <ScrollView style={styles.scroll}>
        {bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardTitle}>{booking.destination}</Text>
              <Text>Date: {booking.date}</Text>
              <Text>Guests: {booking.guests}</Text>
              <Text>Cellphone Number: {booking.budget}</Text>
              <Text>Status: {booking.paid ? "✅ Paid" : "❌ Not Paid"}</Text>

              <View style={styles.cardButtons}>
                {/* ✏️ Edit */}
                <TouchableOpacity
                  style={[styles.cardBtn, { backgroundColor: "#0077b6" }]}
                  onPress={() => editBooking(index)}
                >
                  <Text style={styles.btnText}>✏️ Edit</Text>
                </TouchableOpacity>

                {/* 🗑️ Delete */}
                <TouchableOpacity
                  style={[styles.cardBtn, { backgroundColor: "#e63946" }]}
                  onPress={() => deleteBooking(index)}
                >
                  <Text style={styles.btnText}>🗑️ Delete</Text>
                </TouchableOpacity>

                {/* 💳 Pay Now (only if not yet paid) */}
                {!booking.paid && (
                  <TouchableOpacity
                    style={[styles.cardBtn, { backgroundColor: "#2a9d8f" }]}
                    onPress={() => handlePayment(booking, index)}
                  >
                    <Text style={styles.btnText}>💳 Pay Now</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.subtitle}>No trips booked yet.</Text>
        )}
      </ScrollView>

      {/* 🏠 Back to Home */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#0077b6" }]}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.buttonText}>🏠 Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eaf9ff",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#023e8a",
    marginBottom: 20,
    textAlign: "center",
  },
  scroll: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#555",
  },
  cardButtons: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  cardBtn: {
    flexGrow: 1,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 5,
    marginVertical: 4,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
  buttonsRow: {
    marginTop: 10,
  },
  button: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
