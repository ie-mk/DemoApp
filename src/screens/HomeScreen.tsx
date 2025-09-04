import React from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../components/CustomButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const logout = async () => {
    try {
      await AsyncStorage.removeItem("isLoggedIn");
    } catch (e) {
      console.log(e);
    }
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home</Text>
      <CustomButton
        title="Go to Profile"
        icon="person"
        onPress={() => navigation.navigate("Profile")}
      />
      <CustomButton title="Logout" icon="log-out" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
});
