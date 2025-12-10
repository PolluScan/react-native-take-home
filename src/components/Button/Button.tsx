import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { styles } from "./Button.styles";
import { ButtonProps } from "./types";

export default function Button({
  onPress,
  label,
  color = "#007AFF",
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}
