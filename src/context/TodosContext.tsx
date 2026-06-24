import React, { createContext, useCallback, useContext, useState } from 'react';
import { Todo } from '../types/todo';
import { changeTodoState as changeTodoStateApi, getTodos } from '../api/todos';

interface TodosContextType {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>
  changeTodoState: (id: number) => Promise<void>
}

const TodosCtx = createContext<TodosContextType | undefined>(undefined);

export const TodosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
        try {
          const data = await getTodos();
          setTodos(data);
        } catch {
          setError('Failed to load todos');
        } finally {
          setLoading(false);
        }
  }, [])

  const changeTodoState = useCallback(async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await changeTodoStateApi(id);
            setTodos(prev => prev.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
            ));
        } catch {
            setError('Failed to update todo');
        } finally {
            setLoading(false);
        }
    }, []);

  return (
    <TodosCtx.Provider value={{ todos, loading, error, fetchTodos, changeTodoState }}>
      {children}
    </TodosCtx.Provider>
  );
};

export const useTodosContext = () => {
  const ctx = useContext(TodosCtx);
  if (!ctx) throw new Error('useTodosContext must be used inside TodosProvider');
  return ctx;
};
