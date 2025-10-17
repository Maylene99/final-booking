import { useLocalSearchParams, useRouter } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Payment() {
  const { index } = useLocalSearchParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState(null); // 💳 selected payment method
  const router = useRouter();

  // 🧾 Load selected booking
  useEffect(() => {
    const loadBooking = async () => {
      try {
        const stored = await AsyncStorage.getItem("bookings");
        if (stored) {
          const data = JSON.parse(stored);
          setBooking(data[index]);
        }
      } catch (error) {
        console.error("Error loading booking:", error);
      } finally {
        setLoading(false);
      }
    };
    loadBooking();
  }, [index]);

  // 💳 Confirm Payment
  const handleConfirmPayment = async () => {
    if (!selectedMethod) {
      Alert.alert("⚠️ Select Payment Method", "Please choose a payment method first.");
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("bookings");
      if (stored) {
        const data = JSON.parse(stored);
        data[index].paid = true;
        data[index].paymentMethod = selectedMethod;
        await AsyncStorage.setItem("bookings", JSON.stringify(data));

        Alert.alert(
          "✅ Payment Successful",
          `Your booking has been paid using ${selectedMethod}.`,
          [
            {
              text: "OK",
              onPress: () => router.replace("/my-bookings"),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert("❌ Error", "Something went wrong while processing payment.");
      console.error("Payment error:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0077b6" />
        <Text style={{ textAlign: "center", marginTop: 10 }}>Loading booking details...</Text>
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text>No booking found.</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#0077b6", marginTop: 10 }]}
          onPress={() => router.replace("/my-bookings")}
        >
          <Text style={styles.btnText}>⬅️ Back to My Bookings</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💳 Payment Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Destination:</Text>
        <Text style={styles.value}>{booking.destination}</Text>

        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>{booking.date}</Text>

        <Text style={styles.label}>Guests:</Text>
        <Text style={styles.value}>{booking.guests}</Text>

        <Text style={styles.label}>Cellphone Number:</Text>
        <Text style={styles.value}>{booking.budget}</Text>

        <Text style={styles.label}>Amount to Pay:</Text>
        <Text style={[styles.value, { fontWeight: "bold", fontSize: 18, color: "#0077b6" }]}>
          ₱{booking.amount || 1000}
        </Text>
      </View>

      {/* 💸 Payment Method Options */}
      <Text style={[styles.label, { marginBottom: 10 }]}>Select Payment Method:</Text>
      <View style={styles.methodContainer}>
        {["GCash", "PayMaya", "Credit Card"].map((method) => (
          <TouchableOpacity
            key={method}
            style={[
              styles.methodBtn,
              selectedMethod === method && styles.selectedMethodBtn,
            ]}
            onPress={() => setSelectedMethod(method)}
          >
            <Text
              style={[
                styles.methodText,
                selectedMethod === method && styles.selectedMethodText,
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#2a9d8f", marginTop: 20 }]}
        onPress={handleConfirmPayment}
      >
        <Text style={styles.btnText}>✅ Confirm Payment</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ccc", marginTop: 10 }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.btnText, { color: "#333" }]}>⬅️ Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f9f6",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#023e8a",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
  },
  value: {
    fontSize: 16,
    marginBottom: 10,
  },
  methodContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  methodBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#ccc",
  },
  selectedMethodBtn: {
    backgroundColor: "#0077b6",
    borderColor: "#0077b6",
  },
  methodText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  selectedMethodText: {
    color: "#fff",
    fontWeight: "bold",
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
