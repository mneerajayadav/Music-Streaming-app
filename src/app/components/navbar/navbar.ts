import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; // Required for navigation
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule], // Import routing modules
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  navTitle: string = 'Harmony Stream'; // Data Binding example
}