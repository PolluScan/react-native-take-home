import React from "react";
import { Text, View } from "react-native";
import { styles } from "./UserCard.styles";
import { UserCardProps } from "./types";

const UserCard: React.FC<UserCardProps> = ({ name, email }) => {
  return (
    <View style={styles.card}>
      <Text>{name}</Text>
      {!!email && <Text>{email}</Text>}
    </View>
  );
};

export default UserCard;
