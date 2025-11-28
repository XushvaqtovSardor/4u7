export interface User {
  id: number;
  email: string;
  password: string;
  role: string;
}

export type UserWithoutPassword = Omit<User, 'password'>;
