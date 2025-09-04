import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputChangeEventData,
  Platform,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { colors } from "../styles/globalStyles";
import KeyboardSafeAreaView from "../components/KeyboardSafeAreaView";


type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
 
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    loading: false,
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    const newErrors = { email: "", password: "" };
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    if (!validateForm()) return;
    setFormData((prev) => ({ ...prev, loading: true }));
    setTimeout(async () => {
      await AsyncStorage.setItem("isLoggedIn", "true");
      setFormData((prev) => ({ ...prev, loading: false }));
      navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    }, 2000);
  };

  // const handleKeyPress = (event: any) => {
  //   if (Platform.OS === "web" && event.nativeEvent.key === "Enter") {
  //     handleLogin();
  //   }
  // };

  return (
    <KeyboardSafeAreaView  style={styles.container}>
     

      <View style={styles.formContainer}>
      <View style={{alignItems:'center'}}>
      <Ionicons name="logo-apple-appstore" size={80} color="#4287f5" />
      <Text style={styles.title}> DemoApp </Text>
      </View>
        <Text style={styles.title}>Login</Text>
        <View style={styles.emailcontainer}>
          <View style={styles.inputContainer}>
            <Ionicons name="mail" size={20} color="#555" style={styles.icon} />
            <TextInput
              placeholder="Email"
              value={formData.email}
              onChangeText={(text: string) =>
                setFormData((prev) => ({ ...prev, email: text }))
              }
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          {errors.email && (
            <Text style={styles.errorStyle}>{errors.email}</Text>
          )}

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed"
              size={20}
              color="#555"
              style={styles.icon}
            />
            <TextInput
              placeholder="Password"
              value={formData.password}
              onChangeText={(text: string) =>
                setFormData((prev) => ({ ...prev, password: text }))
              }
              style={styles.input}
              secureTextEntry
            />
          </View>
          {errors.password && (
            <Text style={styles.errorStyle}>{errors.password}</Text>
          )}
        </View>

        <CustomButton title="Login" icon="enter" onPress={handleLogin} loading={formData.loading} />
      </View>
    </KeyboardSafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  formContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "70%",
    height: "70%",
    margin: "auto", 
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
   // elevation: 4,
    // padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 18,
    textAlign: "center",
  },
  emailcontainer: {
    flexDirection: "column",
    width: "70%",
    marginBottom: 12,
    justifyContent: "center",
    alignSelf: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: 12,
    paddingHorizontal: 10,
    height: 46,
    width: "100%",
    backgroundColor: "#fff",
  },
  icon: { marginRight: 8 },
  input: { flex: 1, height: "100%" },
  errorStyle: {
    fontSize: 12,
    color: colors.error,
    marginBottom: 12,
  },
});
