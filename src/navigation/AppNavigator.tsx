import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import type { Task7StackParamList } from './types';
import PostListScreen from '../screens/PostListScreen';
import TodoListScreen from '../screens/TodoListScreen';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator<Task7StackParamList>();

const Task7Stack = () => (
  <Stack.Navigator>
    <Stack.Screen name="UserList" component={UserListScreen} options={{ title: 'Users' }} />
    <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'User Details' }} />
  </Stack.Navigator>
);

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Task 1">
        <Drawer.Screen name="Task 1" component={Task7Stack} />
        <Drawer.Screen name="Task 2" component={PostListScreen} />
        <Drawer.Screen name="Task 3" component={TodoListScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}