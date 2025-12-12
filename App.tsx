import React, { useState, useEffect, useCallback, useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from "react-native";
// Assuming AppState is defined as the combination of all properties
// We will only need User type here now
import { User } from "./src/types"; 
import { appStyles } from "./src/styles/app";
import UserListItem from "./src/components/UserListItem";

export default function App() {
  // 1. Separate State Variables (REPLACEMENT FOR appState)
  const [name, setName] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Existing separate states
  const [email, setEmail] = useState<string>("");
  const [addButtonClickCount, setAddButtonClickCount] = useState<number>(0);
  const [globalCounter, setGlobalCounter] = useState<number>(0);

  console.log("Component rendering");
  // Updated console logs to show separated states
  console.log("Current data:", { name, email, users, count, isLoading });


  const handlePress = useCallback(() => {
    console.log("Button pressed");
    
    // Update separated state: count
    setCount((prev) => prev + 1);
    setGlobalCounter((prev) => prev + 1);
    
    // The commented setTimeout logic is now simplified and removed from here
    // as it was only updating appState.name which is now setName
  }, []);


  // FIX: Add cleanup to the interval subscription
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Interval running");
      
      // Update separated state: count
      setCount((prev) => prev + 1);
    }, 1000);
    
    // FIX: Cleanup function required for setInterval
    return () => clearInterval(interval); 
  }, []);

  // using useCallback to memoize fetchData function
  const fetchData = useCallback(async () => {
    console.log("Fetching data...");

    // Update separated state: isLoading
    setIsLoading(true);

    try {
      // Simulating API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Use the separated 'name' state
      const newUser: User = { id: Math.random(), name: name, email: email };
      
      // Update separated state: users and isLoading
      setUsers((prev) => [...prev, newUser]);
      setIsLoading(false);

    } catch (e: any) {
      console.log(e);
    }
  }, []); // Dependency on stable functions AND the new separated states
  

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
    setName(""); // Clear name input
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
              // Update separated state: name
              setName(text);
            }}
            value={name}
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
          disabled={isLoading} 
        >
          {/* Conditional rendering for ActivityIndicator */}
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={appStyles.buttonText}>Add User</Text>
          )}
        </TouchableOpacity>

        <View style={appStyles.counterContainer}>
          <Text style={appStyles.counterText}>
            {/* Use separated state: count */}
            Count: {count} | Add Button Clicks: {addButtonClickCount} |
            Global: {globalCounter}
          </Text>
          <Text style={appStyles.expensiveCalcText}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
        </View>
        
         {/* Use separated state: users */}
         {users.length > 0 ? (
          <TouchableOpacity
            style={appStyles.buttonSecondary}
            onPress={() => {
              console.log("Clearing users");
              // Update separated state: users
              setUsers([]);
            }}
          >
            <Text style={appStyles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        ) : null}
        <FlatList
          // Use separated state: users
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }: { item: User }) => (
            <UserListItem user={item} />
          )}
        />

        <View style={appStyles.footerContainer}>
          <View>
            <View>
              <Text style={appStyles.footerText}>
                This component is now using recommended separate state variables for better performance!
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}