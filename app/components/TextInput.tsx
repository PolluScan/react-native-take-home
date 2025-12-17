import { StyleSheet, Text, View, TextInput } from "react-native";

import ColorsConstants from "@constants/colors";

export interface TextInputProps {
  onChangeText: (text: string) => void;
  value: string;
  placeholder: string;
  label: string;
  error?: string | undefined;
}

const CustomTextInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
}: TextInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.labelText}>{label}:</Text>
      <TextInput
        style={[
          styles.textInput,
          {
            borderColor: error ? ColorsConstants.ERROR : ColorsConstants.BORDER,
          },
        ]}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
      />
      {error && <Text style={styles.errorMsg}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  labelText: {
    fontSize: 16,
    marginBottom: 5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: ColorsConstants.BORDER,
    padding: 8,
    borderRadius: 4,
    fontSize: 16,
  },
  errorMsg: {
    fontSize: 12,
    color: ColorsConstants.ERROR,
    textAlign: "left",
    marginHorizontal: 4,
    lineHeight: 16,
  },
});

export default CustomTextInput;
