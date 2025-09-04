import React from "react";
import { Image, View, Text, StyleSheet } from "react-native";
import CustomButton from "../components/CustomButton";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export default function WelcomeScreen({ navigation }: Props) {
  React.useLayoutEffect(() => {
    navigation.setOptions({ headerBackVisible: false });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Ionicons name="logo-apple-appstore" size={200} color="#4287f5" />
      <Text style={styles.title}>Welcome to DemoApp </Text>
      <CustomButton
        title="Get Started"
        icon="log-in"
        onPress={() => navigation.navigate("Login")}
      />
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
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
});
