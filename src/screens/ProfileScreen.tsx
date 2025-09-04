import React from "react";
import {
  Image,
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import CustomButton from "../components/CustomButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

export default function ProfileScreen({ navigation }: Props) {
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://i.pravatar.cc/300",
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("isLoggedIn");
    } catch (e) {}
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        {/* <Text style={styles.title}>👤 Profile</Text> */}
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>

        {/* <Text style={{ marginBottom: 20 }}>User details will appear here.</Text> */}
        <CustomButton
          title="Logout"
          icon="log-out"
          onPress={logout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  // container: {
  //   flex: 1,
  //   alignItems: "center",
  //   justifyContent: "center",
  //   padding: 16,
  // },
  formContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "70%",
    height: "70%",
    margin: "auto", 
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    // elevation: 1,
    padding: 20,
  },
  formContainerr: {
    justifyContent: "center",
    alignItems: "center",
    width: "70%",
    // width: Platform.OS === "web" ? "40%" : "70%",
    height: "70%",
    margin: "auto",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    elevation: 15,
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#ddd",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 15,
  },
  email: {
    fontSize: 16,
    color: "gray",
    marginBottom: 30,
  },
});
