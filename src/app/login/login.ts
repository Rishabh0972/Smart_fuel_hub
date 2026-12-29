import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';
  message = '';

  constructor(private router: Router) {}

  login() {

  // User credentials (stored in Local Storage)
  const savedUser =
    localStorage.getItem('userName') || 'User';

  const savedPassword =
    localStorage.getItem('userPassword') || '1234';

  // Admin credentials
  const adminUser = 'Admin';
  const adminPassword = '1234';

  // User Login
  if (
    this.username.trim() === savedUser &&
    this.password === savedPassword
  ) {

    alert('Welcome ' + savedUser);

    this.router.navigate(['/user']);

    return;

  }

  // Admin Login
  if (
    this.username.trim() === adminUser &&
    this.password === adminPassword
  ) {

    alert('Welcome Admin');

    this.router.navigate(['/admin']);

    return;

  }

  // Invalid Login
  alert('Invalid Username or Password');

}

}