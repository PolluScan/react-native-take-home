export interface User {
  id: number;
  name: string;
  email?: string;
}

export interface UsersState {
  users: User[];
  count: number;
  isLoading: boolean;
}
