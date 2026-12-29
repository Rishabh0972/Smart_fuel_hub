import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent {

  constructor(private router: Router){}

  logout(){
    this.router.navigate(['/']);
  }

}