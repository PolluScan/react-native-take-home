
//Interface for a User object.
export interface User {
  id: number;
  name: string;
  email: string;
}


//This encapsulates all major state properties.
export interface AppState {
  name: string;
  email: string;
  users: User[];
  count: number;
  isLoading: boolean;
}