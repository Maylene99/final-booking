import { useLocalSearchParams, useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PaymentMethod() {
  const { method, index } = useLocalSearchParams();
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState("");
  const [gcashNumber, setGcashNumber] = useState("");
  const [paymayaNumber, setPaymayaNumber] = useState("");

  // ✅ Process and confirm payment
  const handleConfirm = async () => {
    try {
      const stored = await AsyncStorage.getItem("bookings");

      if (stored) {
        const data = JSON.parse(stored);

        // Make sure the booking exists
        if (data[index]) {
          const booking = data[index];

          // 🧾 Add payment details
          booking.paid = true;
          booking.paymentMethod = method;
          booking.paymentDate = new Date().toLocaleString();

          // Save back to AsyncStorage
          data[index] = booking;
          await AsyncStorage.setItem("bookings", JSON.stringify(data));
        }
      }

      // ✅ Show success message
      Alert.alert(
        "✅ Payment Successful",
        `Your ${method} payment has been processed successfully!`,
        [
          {
            text: "OK",
            onPress: () => router.replace("/my-bookings"), // Go back to bookings list
          },
        ]
      );
    } catch (error) {
      console.error("Payment error:", error);
      Alert.alert("❌ Error", "Something went wrong while processing payment.");
    }
  };

  // 💡 Render payment UI based on chosen method
  const renderPaymentContent = () => {
    switch (method) {
      case "GCash":
        return (
          <View style={styles.content}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/6/6a/GCash_Logo.svg",
              }}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.instruction}>
              Scan the QR or enter your GCash number
            </Text>
            <Image
              source={{
                uri: "https://api.qrserver.com/v1/create-qr-code/?data=GCashPayment&size=150x150",
              }}
              style={styles.qr}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter GCash number"
              keyboardType="phone-pad"
              value={gcashNumber}
              onChangeText={setGcashNumber}
            />
          </View>
        );

      case "PayMaya":
        return (
          <View style={styles.content}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/b/bf/PayMaya_Logo.svg",
              }}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.instruction}>
              Scan the QR or enter your PayMaya number
            </Text>
            <Image
              source={{
                uri: "https://api.qrserver.com/v1/create-qr-code/?data=PayMayaPayment&size=150x150",
              }}
              style={styles.qr}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter PayMaya number"
              keyboardType="phone-pad"
              value={paymayaNumber}
              onChangeText={setPaymayaNumber}
            />
          </View>
        );

      case "Credit Card":
        return (
          <View style={styles.content}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
              }}
              style={[styles.logo, { height: 60 }]}
              resizeMode="contain"
            />
            <Text style={styles.instruction}>Enter your card details</Text>
            <TextInput
              style={styles.input}
              placeholder="Card Number"
              keyboardType="numeric"
              value={cardNumber}
              onChangeText={setCardNumber}
            />
            <TextInput
              style={styles.input}
              placeholder="Expiry Date (MM/YY)"
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              placeholder="CVV"
              keyboardType="numeric"
              secureTextEntry
            />
          </View>
        );

      default:
        return <Text>Invalid payment method</Text>;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 {method} Payment</Text>

      {renderPaymentContent()}

      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmText}>✅ Confirm {method} Payment</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.confirmBtn, { backgroundColor: "#ccc", marginTop: 10 }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.confirmText, { color: "#333" }]}>⬅️ Back</Text>
      </TouchableOpacity>
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f9f6",
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#023e8a",
    marginBottom: 20,
    textAlign: "center",
  },
  content: {
    alignItems: "center",
    width: "100%",
  },
  logo: {
    width: 120,
    height: 50,
    marginBottom: 10,
  },
  qr: {
    width: 150,
    height: 150,
    marginVertical: 10,
  },
  instruction: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderColor: "#ccc",
    borderWidth: 1,
    marginVertical: 5,
  },
  confirmBtn: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#2a9d8f",
    alignItems: "center",
    width: "90%",
    marginTop: 20,
  },
  confirmText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
