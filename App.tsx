import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native';

// ===================================================================
// TYPESCRIPT INTERFACES
// ===================================================================
// FIX: Added proper TypeScript interfaces instead of using 'any'
// WHY: Type safety catches bugs at compile time and improves IDE autocomplete
interface User {
  id: number;
  name: string;
}

export default function App() {
  // ===================================================================
  // STATE MANAGEMENT
  // ===================================================================
  // FIX: Split single state object into separate states with proper types
  // WHY: Better granularity, easier to update immutably, TypeScript type inference
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // FIX: Renamed variables from x, y, z, a, b to meaningful names
  // WHY: Code readability and maintainability
  const [buttonPressCount, setButtonPressCount] = useState<number>(0);
  const isMountedRef = useRef<boolean>(false);
  
  // ===================================================================
  // MEMOIZED VALUES
  // ===================================================================
  // FIX: Wrapped expensive calculation in useMemo
  // WHY: Prevents recalculation on every render, only recalculates when dependencies change
  const expensiveCalc = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i * Math.random();
    }
    return result;
  }, []); // Empty array means calculate only once on mount

  // ===================================================================
  // MEMOIZED CALLBACKS
  // ===================================================================
  // FIX: Wrapped fetchData in useCallback to prevent recreation on every render
  // WHY: Stable function reference improves performance and prevents unnecessary effect triggers
  const fetchData = useCallback(async () => {
    // FIX: Check if component is mounted before setting state
    // WHY: Prevents memory leaks and "Can't perform state update on unmounted component" warnings
    if (!isMountedRef.current) return;

    console.log('Fetching data...');
    setIsLoading(true);

    try {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // FIX: Check again after async operation
      if (!isMountedRef.current) return;

      // FIX: Immutable state update using functional update and spread operator
      // WHY: React needs new references to detect changes and trigger re-renders
      setUsers(prevUsers => [...prevUsers, {
        id: Date.now() + Math.random(),
        name: `User ${Math.floor(Math.random() * 1000)}`
      }]);
      setIsLoading(false);
    } catch (error) {
      // FIX: Proper error typing and handling
      // WHY: Type safety and proper error management
      console.error('Error fetching data:', error);
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, []); // No dependencies needed since we use functional updates

  // FIX: Wrapped handlePress in useCallback
  // WHY: Prevents function recreation on every render
  const handlePress = useCallback(() => {
    console.log('Button pressed');
    
    // FIX: Immutable state update using functional updater
    // WHY: Ensures we always work with latest state value
    setCount(prevCount => prevCount + 1);

    // FIX: Removed setTimeout with direct state mutation
    // WHY: That was causing race conditions and state mutation bugs
  }, []);

  // FIX: Removed expensive operations from input handler
  // WHY: doSomething() and double fetchData() calls were killing performance on every keystroke
  const updateEmailInput = useCallback((value: string) => {
    console.log('Email input changed:', value);
    setEmail(value);
  }, []);

  // FIX: Separate handler for name input with proper typing
  // WHY: Proper separation of concerns and type safety
  const updateNameInput = useCallback((value: string) => {
    console.log('Name input changed:', value);
    setName(value);
  }, []);

  // FIX: Memoized clear handler
  const handleClearUsers = useCallback(() => {
    console.log('Clearing users');
    // FIX: Immutable state update - set to new empty array
    // WHY: Creates new reference for React to detect change
    setUsers([]);
  }, []);

  // FIX: Memoized add user handler
  const handleAddUser = useCallback(() => {
    console.log('Add user clicked');
    handlePress();
    setButtonPressCount(prev => prev + 1);
    
    // Add user if name and email are provided
    if (name.trim() && email.trim()) {
      setUsers(prevUsers => [...prevUsers, {
        id: Date.now(),
        name: `${name} (${email})`
      }]);
      // Clear inputs after adding
      setName('');
      setEmail('');
    }
  }, [name, email, handlePress]);

  // ===================================================================
  // EFFECTS
  // ===================================================================
  // FIX: Added proper dependency array to prevent infinite loop
  // WHY: Empty dependency array means this only runs once on mount
  useEffect(() => {
    console.log('Component mounted - initial data fetch');
    isMountedRef.current = true;
    fetchData();

    // FIX: Cleanup function to mark component as unmounted
    // WHY: Prevents state updates on unmounted component
    return () => {
      isMountedRef.current = false;
    };
  }, [fetchData]);

  // FIX: Added cleanup for interval to prevent memory leak
  // WHY: Intervals must be cleared when component unmounts
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Interval running');
      // FIX: Use functional update to avoid stale closure
      // WHY: Ensures we always increment the latest count value
      setCount(prevCount => prevCount + 1);
    }, 1000);

    // FIX: Return cleanup function
    // WHY: Clears interval when component unmounts, preventing memory leak
    return () => {
      console.log('Clearing interval');
      clearInterval(interval);
    };
  }, []); // Empty array means setup once, cleanup on unmount

  // ===================================================================
  // RENDER HELPERS
  // ===================================================================
  // FIX: Extracted FlatList renderItem to separate memoized component
  // WHY: Better performance, prevents recreation on every render
  const renderUserItem = useCallback(({ item }: { item: User }) => (
    <View style={styles.userItem}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userId}>ID: {item.id}</Text>
    </View>
  ), []);

  // FIX: Memoized keyExtractor for FlatList
  // WHY: Prevents recreation and improves list performance
  const keyExtractor = useCallback((item: User) => item.id.toString(), []);

  // ===================================================================
  // RENDER
  // ===================================================================
  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Text style={styles.title}>
          User Profile Manager
        </Text>

        {/* Name Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter name"
            value={name}
            onChangeText={updateNameInput}
            accessibilityLabel="Name input"
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.input}
            value={email}
            placeholder="Enter email"
            onChangeText={updateEmailInput}
            keyboardType="email-address"
            autoCapitalize="none"
            accessibilityLabel="Email input"
          />
        </View>

        {/* Add User Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddUser}
          accessibilityLabel="Add user button"
          accessibilityRole="button"
        >
          <Text style={styles.addButtonText}>
            Add User
          </Text>
        </TouchableOpacity>

        {/* Stats Display */}
        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>
            Count: {count} | Presses: {buttonPressCount}
          </Text>
          <Text style={styles.subText}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
          {isLoading && (
            <Text style={styles.loadingText}>Loading...</Text>
          )}
        </View>

        {/* Users List */}
        <View style={styles.usersSection}>
          <Text style={styles.sectionTitle}>
            Users ({users.length}):
          </Text>
          
          {/* FIX: Replaced .map() with FlatList and added proper key extraction */}
          {/* WHY: FlatList is optimized for lists, proper keys prevent React warnings */}
          <FlatList
            data={users}
            renderItem={renderUserItem}
            keyExtractor={keyExtractor}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No users yet. Add some!</Text>
            }
          />
        </View>

        {/* Clear Button */}
        {users.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearUsers}
            accessibilityLabel="Clear all users button"
            accessibilityRole="button"
          >
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Refactored with React Native best practices
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// ===================================================================
// STYLES
// ===================================================================
// FIX: Moved all inline styles to StyleSheet
// WHY: StyleSheet.create() optimizes styles and improves performance
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    marginTop: 50,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginTop: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  statsText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  subText: {
    fontSize: 14,
    color: '#666',
  },
  loadingText: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 5,
    fontStyle: 'italic',
  },
  usersSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  userItem: {
    padding: 12,
    backgroundColor: '#f0f0f0',
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  userName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  userId: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 20,
  },
  clearButton: {
    backgroundColor: '#FF3B30',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 30,
    marginBottom: 20,
    padding: 15,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
