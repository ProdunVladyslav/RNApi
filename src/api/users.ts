import client from './client';
import type { User } from '../types/user';

export const getUsers = async (): Promise<User[]> => {
  const { data } = await client.get<User[]>('/users');
  return data;
};

export const getUserById = async (id: number): Promise<User> => {
  const { data } = await client.get<User>(`/users/${id}`);
  return data;
};