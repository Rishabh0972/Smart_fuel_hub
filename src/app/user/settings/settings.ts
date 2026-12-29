import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsComponent {

  activeTab = 'profile';
  

  profile = {

  username: localStorage.getItem('userName') || 'User',  

  name: 'Rishabh Goyal',

  email: 'rishabh@gmail.com',

  phone: '8000570972',

  address: 'Jaipur, Rajasthan'

};

notifications = {

  billGenerated: true,

  lowFuel: true,

  dailyReport: false,

  weeklyReport: false,

  sound: true

};

security = {

  currentPassword: '',

  newPassword: '',

  confirmPassword: ''

};


constructor() {

  const data = localStorage.getItem('profile');

  if (data) {

    this.profile = JSON.parse(data);

  }

  const savedNotifications = localStorage.getItem('notifications');

if (savedNotifications) {

  this.notifications = JSON.parse(savedNotifications);

}

}

saveProfile() {

  localStorage.setItem(
    'profile',
    JSON.stringify(this.profile)
  );

  localStorage.setItem(
    'userName',
    this.profile.username
  );

  alert('Profile Updated Successfully');

}

saveNotifications() {

  localStorage.setItem(

    'notifications',

    JSON.stringify(this.notifications)

  );

  alert('Notification Settings Saved');

}

changePassword() {

  const oldPassword =
    localStorage.getItem('userPassword') || '1234';

  if (this.security.currentPassword !== oldPassword) {

    alert('Current password is incorrect.');

    return;

  }

  if (!this.security.newPassword) {

    alert('Enter a new password.');

    return;

  }

  if (
    this.security.newPassword !==
    this.security.confirmPassword
  ) {

    alert('New password and Confirm password do not match.');

    return;

  }

  localStorage.setItem(
    'userPassword',
    this.security.newPassword
  );

  alert('Password updated successfully.');

  this.security = {

    currentPassword: '',

    newPassword: '',

    confirmPassword: ''

  };

}

checkUpdates() {

  alert('You are already using the latest version (v1.0.0).');

}

clearCache() {

  if(confirm('Clear application cache?')){

    localStorage.removeItem('notifications');

    alert('Cache Cleared Successfully');

  }

}

}