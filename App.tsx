import React, { useState, useEffect, useCallback, useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from "react-native";
import { AppState, User } from "./src/types";
import { appStyles } from "./src/styles/app";
import UserListItem from "./src/components/UserListItem";

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    name: "",
    email: "",
    users: [],
    count: 0,
    isLoading: false,
  });

  const [email, setEmail] = useState("");
  const [addButtonClickCount, setAddButtonClickCount] = useState(0);
  const [globalCounter, setGlobalCounter] = useState(0);

  console.log("Component rendering");
  console.log("Current data:", appState);


const handlePress = useCallback(() => {
    console.log("Button pressed");
    
    setAppState((prev) => ({ ...prev, count: prev.count + 1 }));
    setGlobalCounter((prev) => prev + 1);

    setTimeout(() => {
      setAppState((prev) => ({ ...prev, name: "Updated" }));
    }, 100);
  }, []);


// FIX: Add cleanup to the interval subscription
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Interval running");

      setAppState((prev) => ({ ...prev, count: prev.count + 1 }));
    }, 1000);
    
    // FIX: Cleanup function required for setInterval
    return () => clearInterval(interval); 
  }, []);

  // using useCallback to memoize fetchData function
  const fetchData = useCallback(async () => {
    console.log("Fetching data...");

    setAppState((prev) => ({ ...prev, isLoading: true }));

    try {
      // Simulating API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const newUser = { id: Math.random(), name: "User " + Math.random() };
      setAppState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        isLoading: false,
      }));
    } catch (e: any) {
      console.log(e);
    }
  }, [appState.users.length]);
  

  // we removed fetchData from here to avoid recreating on each render and user input
  const updateInput = useCallback((value: string) => {
    console.log("Input changed:", value);
    setEmail(value);
  },[]);

  // Add useEffect to call fetchData once on mount
  useEffect(() => {
    // We define an inner async function to manage the call
    const callFetchData = async () => {
        await fetchData();
    };
    
    callFetchData();

    // No cleanup logic is necessary for a fire-and-forget initial fetch,
    // assuming AbortController is not used (per previous requests).
}, [fetchData]);

// Using useMemo for the expensive calculation (runs only once)
const expensiveCalc = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
        result += i * Math.random();
    }
    return result;
}, []); // Empty dependency array: memoized value

const handleAddUser = useCallback(() => {
    console.log("Add user clicked");
    handlePress(); // Handles count/global state/setTimeout
    fetchData();  // Handles fetching new user/loading state
    setAddButtonClickCount(prev => prev + 1);
    setEmail(""); // Clear input
}, [handlePress, fetchData]); // Dependency on stable functions

  return (
    <ScrollView style={appStyles.scrollContainer}>
      <StatusBar style="auto" />
      <View style={appStyles.profileContainer}>
        <Text style={appStyles.headerText}>User Profile Manager</Text>

        <View style={appStyles.inputGroup}>
          <Text style={appStyles.inputLabel}>Name:</Text>
          <TextInput
            style={appStyles.textInput}
            placeholder="Enter name"
            onChangeText={(text) => {
              console.log("Name input:", text);
              // we always should avoid direct state mutation, thats leading to skipped re-renders.
              setAppState((prev) => ({ ...prev, name: text }));
            }}
          />
        </View>

        <View style={appStyles.inputGroup}>
          <Text style={appStyles.inputLabel}>Email:</Text>
          <TextInput
            style={appStyles.textInput}
            value={email}
            placeholder="Enter email"
            onChangeText={updateInput}
          />
        </View>

        <TouchableOpacity
          style={appStyles.buttonPrimary}
          onPress={handleAddUser}
        >
          <Text style={appStyles.buttonText}>Add User</Text>
        </TouchableOpacity>

        <View style={appStyles.counterContainer}>
          <Text style={appStyles.counterText}>
            Count: {appState.count} | Add Button Clicks: {addButtonClickCount} |
            Global: {globalCounter}
          </Text>
          <Text style={appStyles.expensiveCalcText}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
        </View>
        {/* users already shown using FlatList no need to map again */}
         {appState.users.length > 0 ? (
          <TouchableOpacity
            style={appStyles.buttonSecondary}
            onPress={() => {
              console.log("Clearing users");
              setAppState((prev) => ({ ...prev, users: [] }));
            }}
          >
            <Text style={appStyles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        ) : null}
        <FlatList
          data={appState.users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }: { item: User }) => (
            <UserListItem user={item} />
          )}
        />

       

        <View style={appStyles.footerContainer}>
          <View>
            <View>
              <Text style={appStyles.footerText}>
                This component is full of bad practices for interview purposes
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
