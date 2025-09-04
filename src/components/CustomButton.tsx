import React from "react";
import {
  ActivityIndicator,
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { colors } from "../styles/globalStyles";

type Props = {
  title: string;
  onPress: () => void;
  icon?: ComponentProps<typeof Ionicons>["name"];
  loading?: boolean;
  style?: object;
};

export default function CustomButton({
  title,
  onPress,
  icon,
  loading = false,
  style,
}: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      disabled={loading}
      onPress={onPress}
    >
      <View style={styles.row}>
        {icon && (
          <Ionicons name={icon} size={20} color="white" style={styles.icon} />
        )}
        <Text style={styles.text}>{title}</Text>
        {loading && (
          <ActivityIndicator
            size="small"
            color={colors.white}
            style={{ marginLeft: 8 }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 6,
    width: "50%",
  },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  icon: { marginRight: 8 },
  text: { color: "white", fontWeight: "600" },
});
