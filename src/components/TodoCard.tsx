import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Todo } from '../types/todo';

interface Props {
    todo: Todo;
    onPress: () => void;
}

export default function TodoCard({ todo, onPress }: Props) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <View style={[styles.dot, todo.completed ? styles.dotDone : styles.dotPending]} />
                <Text style={styles.title}>{todo.title}</Text>
            </View>
            <Text style={[styles.status, todo.completed ? styles.done : styles.pending]}>
                {todo.completed ? 'Done' : 'In progress'}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    dotDone: {
        backgroundColor: '#22c55e',
    },
    dotPending: {
        backgroundColor: '#f59e0b',
    },
    title: {
        flex: 1,
        fontSize: 15,
        color: '#111827',
    },
    status: {
        marginTop: 6,
        marginLeft: 20,
        fontSize: 12,
    },
    done: {
        color: '#22c55e',
    },
    pending: {
        color: '#f59e0b',
    },
});