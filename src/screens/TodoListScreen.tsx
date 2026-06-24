import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useTodosContext } from '../context/TodosContext';
import TodoCard from '../components/TodoCard';

const TodoListScreen = () => {
    const { loading, todos, fetchTodos, changeTodoState, error } = useTodosContext();

    useEffect(() => { fetchTodos(); }, []);

    if (loading) return <ActivityIndicator style={{ flex: 1 }} />;
    if (error) return <Text>{error}</Text>;
    return (
        <FlatList
            data={todos}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <TodoCard
                    todo={item}
                    onPress={ () => changeTodoState(item.id)}
                />
            )}
            ListHeaderComponent={<Text>Todos</Text>} 
        />
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TodoListScreen;