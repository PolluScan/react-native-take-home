import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../components/Button/Button";
import InputField from "../../components/InputField/InputField";
import UserCard from "../../components/UserCard/UserCard";
import { AppDispatch, RootState } from "../../store/store";
import { User } from "../../store/types";
import { addUser, clearUsers, fetchData } from "../../store/usersSlice";
import { styles } from "./MainApp.styles";

function MainApp() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector((state: RootState) => state.users.users);
  const count = useSelector((state: RootState) => state.users.count);

  const updateName = (val: string) => setName(val);
  const updateEmail = (val: string) => setEmail(val);
  const handlePress = () => {
    dispatch(addUser({ id: Math.random(), name, email }));
    setName("");
    setEmail("");
  };

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  const expensiveCalc = useMemo(() => {
    let total = 0;
    for (let i = 0; i < 1000000; i++) {
      total += i * Math.random();
    }
    return total;
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={{ marginTop: 50, padding: 10 }}>
        <Text style={styles.title}>User Profile Manager</Text>
        <InputField
          placeholder="Enter name"
          label="Name"
          value={name}
          onChange={updateName}
        />
        <InputField
          placeholder="Enter email"
          label="Email"
          value={email}
          onChange={updateEmail}
        />
        <Button label="Add User" onPress={handlePress} />

        <View style={styles.space}>
          <Text style={styles.subtitle}>Count: {count}</Text>
          <Text style={styles.label}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
        </View>

        <View style={styles.space}>
          <Text style={styles.subtitle}>Users ({users.length}):</Text>
        </View>

        <FlatList<User>
          keyExtractor={(item) => String(item.id)}
          data={users}
          renderItem={({ item }) => (
            <UserCard name={item.name} email={item.email} />
          )}
        />

        {users.length > 0 ? (
          <Button
            label="Clear All"
            color={"#FF3B30"}
            onPress={() => {
              dispatch(clearUsers());
            }}
          />
        ) : null}
        <View style={styles.space}>
          <Text style={styles.caption}>
            This component is full of bad practices for interview purposes
          </Text>
        </View>
      </View>
    </View>
  );
}

export default MainApp;
