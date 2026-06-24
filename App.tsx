if (__DEV__) require('./ReactotronConfig')
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { UserProvider } from './src/context/UserContext';
import { PostFiltersProvider } from './src/context/PostFiltersContext';
import TodoListScreen from './src/screens/TodoListScreen';
import { TodosProvider } from './src/context/TodosContext';

export default function App() {
  return (
    <TodosProvider>
      <PostFiltersProvider>
        <UserProvider>
          <AppNavigator />
        </UserProvider>
      </PostFiltersProvider>
    </TodosProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
