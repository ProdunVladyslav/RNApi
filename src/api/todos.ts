import { Todo } from "../types/todo";
import client from "./client";

export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await client.get<Todo[]>('/todos');
  return data;
};

export const changeTodoState = async (id: number): Promise<boolean> => {
  const { data } = await client.patch<boolean>(`/todos/${id}`);
  return data;
};