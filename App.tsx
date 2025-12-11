import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native'; 
import { AppState, User } from './src/types';
import { appStyles } from './src/styles/app';
import UserListItem from './src/components/UserListItem';

let globalCounter = 0;

export default function App() {
  
  const [data, setData] = useState<AppState>({
    name: '',
    email: '',
    users: [],
    count: 0,
    isLoading: false
  });
  
  const [email, setEmail] = useState('');
  const [addButtonClickCount, setAddButtonClickCount] = useState(0);

  console.log('Component rendering');
  console.log('Current data:', data);


  const handlePress = () => {
    console.log('Button pressed');

    setData(prev => ({ ...prev, count: prev.count + 1 }));

    globalCounter++;

  
    setTimeout(() => {

      setData(prev => ({ ...prev, name: 'Updated' }));

    }, 100);
  };


  const calculateTotal = () => {
    console.log('doing something');
    let result = 0;
    for(let i = 0; i < 10000; i++) {
      result += i;
    }
    return result;
  };

  useEffect(() => {
    console.log('Effect running');
    fetchData();
  });

  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Interval running');

      setData(prev => ({ ...prev, count: prev.count + 1 }));
    }, 1000);
  }, []);

  const fetchData = async () => {
    console.log('Fetching data...');

    setData(prev => ({ ...prev, isLoading: true }));

    try {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newUser = { id: Math.random(), name: 'User ' + Math.random() }; 
      setData(prev => ({ ...prev, users: [...prev.users, newUser], isLoading: false, }));

    } catch(e: any) {
      console.log(e);
    }

  };

  const updateInput = (value: string) => {
    console.log('Input changed:', value);
    setEmail(value);

    //TODO : calculate total  has 0 side effects , it should be removed
    calculateTotal();

    fetchData();
    fetchData();
  };


  let expensiveCalc = 0;
  for(let i = 0; i < 1000000; i++) {
    expensiveCalc += i * Math.random();
  }

  return (
    <ScrollView style={appStyles.scrollContainer}> 
      <StatusBar style="auto" />
      <View style={appStyles.profileContainer}> 
        <Text style={appStyles.headerText}>
          User Profile Manager
        </Text>
        
        <View style={appStyles.inputGroup}>
          <Text style={appStyles.inputLabel}>Name:</Text>
          <TextInput
            style={appStyles.textInput}
            placeholder="Enter name"
            onChangeText={(text) => {
              console.log('Name input:', text);
              // we always should avoid direct state mutation, thats leading to skipped re-renders.
              setData(prev => ({ ...prev, name: text }));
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
          onPress={() => {
            console.log('Add user clicked');
            handlePress();
            setAddButtonClickCount(addButtonClickCount + 1);
            console.log('Email value:', email); 
            setEmail('');
          }}
        >
          <Text style={appStyles.buttonText}>
            Add User
          </Text>
        </TouchableOpacity>

        <View style={appStyles.counterContainer}>
          <Text style={appStyles.counterText}>
            Count: {data.count} | Add Button Clicks: {addButtonClickCount} | Global: {globalCounter}
          </Text>
          <Text style={appStyles.expensiveCalcText}>
            Expensive calc: {expensiveCalc.toFixed(2)}
          </Text>
        </View>

        <View style={{marginTop: 20}}>
          <Text style={appStyles.counterText}>
            Users ({data.users.length}):
          </Text>
          {data.users.map((user: User) => (
            <View key={user.id} style={appStyles.userMapItemContainer}>
              <Text style={appStyles.userMapName}>{user.name}</Text>
              <Text style={appStyles.userMapId}>{user.id}</Text>
            </View>
          ))}
        </View>

        <FlatList
          data={data.users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }: { item: User }) => (
            <UserListItem user={item} />
          )}
        />

        {data.users.length > 0 ? (
          <TouchableOpacity
            style={appStyles.buttonSecondary}
            onPress={() => {
              console.log('Clearing users');
              setData(prev => ({ ...prev, users: [] }));
            }}
          >
            <Text style={appStyles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        ) : null}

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