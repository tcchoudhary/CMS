export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

export const initialUsers: User[] = [
  { id: 1, name: "Rahul", email: "rahul@test.com", active: true },
  { id: 2, name: "Amit", email: "amit@test.com", active: false },
  { id: 3, name: "Neha", email: "neha@test.com", active: true },
];
