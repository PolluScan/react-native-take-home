import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native';

// TypeScript interfaces
interface User {
  id: number;
  name: string;
}

interface AppState {
  name: string;
  email: string;
  users: User[];
  count: number;
  isLoading: boolean;
}

export default function App() {
  // Split state into separate, properly typed state variables
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Use refs appropriately - for values that don't need to trigger re-renders
  const fetchDataAbortControllerRef = useRef<AbortController | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize expensive calculation to prevent recalculation on every render
  const expensiveCalc = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i * Math.random();
    }
    return result;
  }, []); // Only calculate once on mount

  // Memoize expensive function to prevent recreation on every render
  const doSomething = useCallback(() => {
    let result = 0;
    for (let i = 0; i < 10000; i++) {
      result += i;
    }
    return result;
  }, []);

  // Fetch data function with proper error handling and race condition prevention
  const fetchData = useCallback(async () => {
    // Cancel previous request if it exists
    if (fetchDataAbortControllerRef.current) {
      fetchDataAbortControllerRef.current.abort();
    }

    // Create new abort controller for this request
    const abortController = new AbortController();
    fetchDataAbortControllerRef.current = abortController;

    setIsLoading(true);

    try {
      // Simulating API call
      await new Promise((resolve, reject) => {
        // Check if aborted
        if (abortController.signal.aborted) {
          reject(new Error('Request aborted'));
          return;
        }

        setTimeout(() => {
          if (abortController.signal.aborted) {
            reject(new Error('Request aborted'));
            return;
          }
          resolve(undefined);
        }, 2000);
      });

      // Check if request was aborted before updating state
      if (abortController.signal.aborted) {
        return;
      }

      // Properly update state without mutation
      setUsers(prevUsers => [
        ...prevUsers,
        {
          id: Date.now() + Math.random(), // Better ID generation
          name: `User ${prevUsers.length + 1}`,
        },
      ]);
    } catch (error) {
      // Proper error handling
      if (error instanceof Error && error.message !== 'Request aborted') {
        console.error('Error fetching data:', error);
      }
    } finally {
      // Only update loading state if request wasn't aborted
      if (!abortController.signal.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  // Effect to fetch data on mount only
  useEffect(() => {
    fetchData();

    // Cleanup function to abort pending requests
    return () => {
      if (fetchDataAbortControllerRef.current) {
        fetchDataAbortControllerRef.current.abort();
      }
    };
  }, [fetchData]);

  // Effect for interval with proper cleanup
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    // Cleanup interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []); // Empty dependency array - only run on mount

  // Handle name input change
  const handleNameChange = useCallback((text: string) => {
    setName(text);
  }, []);

  // Handle email input change - optimized to prevent unnecessary calls
  const handleEmailChange = useCallback((text: string) => {
    setEmail(text);
    // Only call expensive function if needed (removed unnecessary fetchData calls)
    doSomething();
  }, [doSomething]);

  // Handle add user button press
  const handleAddUser = useCallback(() => {
    if (!name.trim() || !email.trim()) {
      return; // Don't add empty users
    }

    // Properly update count without mutation
    setCount(prevCount => prevCount + 1);

    // Add user to list
    setUsers(prevUsers => [
      ...prevUsers,
      {
        id: Date.now() + Math.random(),
        name: name.trim(),
      },
    ]);

    // Clear inputs
    setName('');
    setEmail('');
  }, [name, email]);

  // Handle clear all users
  const handleClearUsers = useCallback(() => {
    setUsers([]);
  }, []);

  // Render user item for FlatList
  const renderUserItem = useCallback(({ item }: { item: User }) => (
    <View style={styles.userItem}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userId}>ID: {item.id.toFixed(2)}</Text>
    </View>
  ), []);

  // Extract key for FlatList items
  const keyExtractor = useCallback((item: User) => item.id.toString(), []);

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Text style={styles.title}>User Profile Manager</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter name"
            value={name}
            onChangeText={handleNameChange}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.input}
            value={email}
            placeholder="Enter email"
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, styles.addButton, (!name.trim() || !email.trim()) && styles.buttonDisabled]}
          onPress={handleAddUser}
          disabled={!name.trim() || !email.trim()}
        >
          <Text style={styles.buttonText}>Add User</Text>
        </TouchableOpacity>

        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>Count: {count}</Text>
          <Text style={styles.statsSubtext}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
        </View>

        <View style={styles.usersContainer}>
          <Text style={styles.sectionTitle}>
            Users ({users.length}):
          </Text>
          {isLoading && users.length === 0 && (
            <ActivityIndicator size="small" color="#007AFF" style={styles.loader} />
          )}
          <FlatList
            data={users}
            renderItem={renderUserItem}
            keyExtractor={keyExtractor}
            scrollEnabled={false} // Disable nested scrolling since we're in a ScrollView
            ListEmptyComponent={
              !isLoading ? (
                <Text style={styles.emptyText}>No users yet. Add one above!</Text>
              ) : null
            }
          />
        </View>

        {users.length > 0 && (
          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={handleClearUsers}
          >
            <Text style={styles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    marginTop: 50,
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
    padding: 8,
    borderRadius: 4,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#007AFF',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
    marginTop: 15,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    marginTop: 25,
  },
  statsText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  statsSubtext: {
    fontSize: 14,
    color: '#666',
  },
  usersContainer: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  userItem: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    marginBottom: 8,
    borderRadius: 4,
  },
  userName: {
    fontSize: 16,
    color: '#333',
  },
  userId: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  loader: {
    marginVertical: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginVertical: 20,
    fontStyle: 'italic',
  },
});
