import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { User } from '../../models/user.model';
import { UserManagementService } from '../../services/user-management.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];

  searchText = '';

  roleFilter = 'All';
  statusFilter = 'All';

  sortBy = 'id';
  sortOrder = 'asc';

  // Pagination
currentPage = 1;
itemsPerPage = 5;
totalPages = 1;

paginatedUsers: User[] = [];

  editing = false;
  editingId = 0;

  selectedUser: User | null = null;

  deleteUserId: number | null = null;
  showDeleteModal = false;

  // Toast
  showToast = false;
  toastMessage = '';
  toastType = 'success';

  newUser: User = {
    id: 0,
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'User',
    status: 'Active',
    createdAt: ''
  };

  constructor(
    private userService: UserManagementService
  ) {}

  ngOnInit(): void {

    this.userService.users$.subscribe(users => {

      this.users = users;
      this.searchUsers();

    });

  }

  // ==========================
  // Add / Update User
  // ==========================

  addUser(): void {

    if (
      !this.newUser.fullName.trim() ||
      !this.newUser.email.trim() ||
      !this.newUser.phone.trim() ||
      !this.newUser.password.trim()
    ) {

      this.showToastMessage('Please fill all fields.', 'error');
      return;

    }

    if (this.editing) {

      this.userService.updateUser({

        ...this.newUser,
        id: this.editingId

      });

      this.showToastMessage('User updated successfully.');

    } else {

      this.userService.addUser({

        ...this.newUser,
        id: Date.now(),
        createdAt: new Date().toISOString()

      });

      this.showToastMessage('User added successfully.');

    }

    this.resetForm();
    this.searchUsers();

  }

  // ==========================
  // Edit User
  // ==========================

  editUser(user: User): void {

    this.newUser = {

      ...user

    };

    this.editing = true;
    this.editingId = user.id;

    window.scrollTo({

      top: 0,
      behavior: 'smooth'

    });

  }

  // ==========================
  // Cancel Edit
  // ==========================

  cancelEdit(): void {

    this.resetForm();

  }

  // ==========================
  // Delete User
  // ==========================

  deleteUser(id: number): void {

    this.userService.deleteUser(id);

    this.selectedUser = null;

    this.searchUsers();

  }

  // ==========================
  // Search + Filter + Sort
  // ==========================

  searchUsers(): void {

    const search = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter(user => {

      const matchesSearch =

        user.fullName.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.phone.toLowerCase().includes(search) ||
        user.role.toLowerCase().includes(search);

      const matchesRole =

        this.roleFilter === 'All' ||
        user.role === this.roleFilter;

      const matchesStatus =

        this.statusFilter === 'All' ||
        user.status === this.statusFilter;

      return matchesSearch && matchesRole && matchesStatus;

    });

    this.filteredUsers.sort((a: any, b: any) => {

      let valueA: any;
      let valueB: any;

      switch (this.sortBy) {

        case 'name':

          valueA = a.fullName.toLowerCase();
          valueB = b.fullName.toLowerCase();
          break;

        case 'role':

          valueA = a.role;
          valueB = b.role;
          break;

        case 'created':

          valueA = new Date(a.createdAt).getTime();
          valueB = new Date(b.createdAt).getTime();
          break;

        default:

          valueA = a.id;
          valueB = b.id;

      }

      if (valueA < valueB)
        return this.sortOrder === 'asc' ? -1 : 1;

      if (valueA > valueB)
        return this.sortOrder === 'asc' ? 1 : -1;

      return 0;

    });

    this.updatePagination();

  }


  // ==========================
  // Pagination
  // ==========================

  updatePagination(): void {

  console.log('Filtered:', this.filteredUsers.length);

  this.totalPages = Math.ceil(this.filteredUsers.length / this.itemsPerPage);

  console.log('Total Pages:', this.totalPages);

  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;

  this.paginatedUsers = this.filteredUsers.slice(start, end);

  console.log('Paginated:', this.paginatedUsers);

}
previousPage(): void {

  if (this.currentPage > 1) {

    this.currentPage--;
    this.updatePagination();

  }

}

nextPage(): void {

  if (this.currentPage < this.totalPages) {

    this.currentPage++;
    this.updatePagination();

  }

}

changeItemsPerPage(): void {

  this.currentPage = 1;
  this.updatePagination();

}

printUsers(): void {

  const printWindow = window.open('', '_blank');

  if (!printWindow) {
    return;
  }

  let rows = '';

  this.filteredUsers.forEach(user => {

    rows += `
      <tr>
        <td>${user.id}</td>
        <td>${user.fullName}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>${user.role}</td>
        <td>${user.status}</td>
        <td>${new Date(user.createdAt).toLocaleDateString()}</td>
      </tr>
    `;

  });

  printWindow.document.write(`
    <html>
    <head>
      <title>Smart Fuel Hub - Users Report</title>

      <style>

        body{
          font-family:Arial,sans-serif;
          padding:30px;
        }

        h1{
          text-align:center;
          color:#2563eb;
        }

        table{
          width:100%;
          border-collapse:collapse;
          margin-top:20px;
        }

        th,td{
          border:1px solid #ddd;
          padding:10px;
          text-align:left;
        }

        th{
          background:#2563eb;
          color:white;
        }

      </style>

    </head>

    <body>

      <h1>Smart Fuel Hub</h1>

      <h2 style="text-align:center;">
        User Management Report
      </h2>

      <table>

        <thead>

          <tr>

            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created</th>

          </tr>

        </thead>

        <tbody>

          ${rows}

        </tbody>

      </table>

    </body>

    </html>
  `);

  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();

}

    // ==========================
  // View User
  // ==========================

  viewUser(user: User): void {

    this.selectedUser = user;

  }

  // ==========================
  // Close Profile
  // ==========================

  closeProfile(): void {

    this.selectedUser = null;

  }

  // ==========================
  // Delete Confirmation
  // ==========================

  confirmDelete(id: number): void {

    this.deleteUserId = id;
    this.showDeleteModal = true;

  }

  cancelDelete(): void {

    this.deleteUserId = null;
    this.showDeleteModal = false;

  }

  deleteConfirmed(): void {

    if (this.deleteUserId !== null) {

      this.deleteUser(this.deleteUserId);

      this.showToastMessage(
        'User deleted successfully.',
        'delete'
      );

    }

    this.cancelDelete();

  }

  // ==========================
  // Toast Notification
  // ==========================

  showToastMessage(
    message: string,
    type: string = 'success'
  ): void {

    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {

      this.showToast = false;

    }, 3000);

  }

  // ==========================
  // Reset Form
  // ==========================

  private resetForm(): void {

    this.newUser = {

      id: 0,
      fullName: '',
      email: '',
      phone: '',
      password: '',
      role: 'User',
      status: 'Active',
      createdAt: ''

    };

    this.editing = false;
    this.editingId = 0;

    this.searchUsers();

  }

}