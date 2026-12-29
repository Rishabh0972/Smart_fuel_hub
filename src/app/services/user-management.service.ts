import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {

  private storageKey = 'fuelHubUsers';

  private users: User[] = [];

  private usersSubject = new BehaviorSubject<User[]>([]);

  users$ = this.usersSubject.asObservable();

  constructor() {
    this.loadUsers();
  }

  // ==========================
  // Load Users
  // ==========================

  private loadUsers(): void {

    if (typeof window === 'undefined') {
      return;
    }

    const data = localStorage.getItem(this.storageKey);

    if (data) {
      this.users = JSON.parse(data);
    }

    this.usersSubject.next([...this.users]);

  }

  // ==========================
  // Save Users
  // ==========================

  private saveUsers(): void {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.users)
    );

    this.usersSubject.next([...this.users]);

  }

  // ==========================
  // Get Users
  // ==========================

  getUsers(): User[] {

    return [...this.users];

  }

  // ==========================
  // Add User
  // ==========================

  addUser(user: User): void {

    this.users.unshift(user);

    this.saveUsers();

  }

  // ==========================
  // Update User
  // ==========================

  updateUser(updatedUser: User): void {

    const index = this.users.findIndex(
      u => u.id === updatedUser.id
    );

    if (index !== -1) {

      this.users[index] = updatedUser;

      this.saveUsers();

    }

  }

  // ==========================
  // Delete User
  // ==========================

  deleteUser(id: number): void {

    this.users = this.users.filter(
      user => user.id !== id
    );

    this.saveUsers();

  }

  // ==========================
  // Get User By ID
  // ==========================

  getUserById(id: number): User | undefined {

    return this.users.find(
      user => user.id === id
    );

  }

  // ==========================
  // Clear Users
  // ==========================

  clearUsers(): void {

    this.users = [];

    this.saveUsers();

  }

}