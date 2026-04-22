import { Component } from '@angular/core';
import { Login } from '../login/login';
import { Logout } from '../logout/logout';
import { profile } from '../profile/profile';

@Component({
  selector: 'app-home',
  imports: [Login,Logout,profile],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
