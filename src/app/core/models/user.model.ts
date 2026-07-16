export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

export type SessionUser = Omit<User, 'password'>;
