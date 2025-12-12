// src/components/UserListItem.tsx

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Import the User interface for strong typing
import { User } from '../types'; 

interface UserListItemProps {
  user: User;
}

// BEST PRACTICE: Using React.memo to prevent unnecessary re-renders
const UserListItem: React.FC<UserListItemProps> = memo(({ user }) => {
  console.log(`Rendering User: ${user.name}`);

  return (
    <View style={styles.container}>
      <Text style={styles.nameText}>{user.name}</Text>
      <Text style={styles.nameText}>{user.email}</Text>
      <Text style={styles.idText}>ID: {user.id}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    marginTop: 5,
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  nameText: {
    fontSize: 16,
    fontWeight: '500',
  },
  idText: {
    fontSize: 12,
    color: '#666',
  }
});

export default UserListItem;