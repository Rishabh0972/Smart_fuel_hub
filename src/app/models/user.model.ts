export interface User {

  id: number;

  fullName: string;

  email: string;

  phone: string;

  password: string;

  role: 'Admin' | 'User';

  status: 'Active' | 'Inactive';

  createdAt: string;

}