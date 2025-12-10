import React from "react";
import { Text, TextInput, View } from "react-native";
import { styles } from "./InputField.styles";
import { InputFieldProps } from "./types";

export default function InputField({
  label,
  value,
  placeholder,
  onChange,
}: InputFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}:</Text>
      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        onChangeText={onChange}
      />
    </View>
  );
}
