import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="container">
        <div class="logo">
          <h1><span class="asbl">ASBL</span> <span class="projects">Projects</span></h1>
        </div>
        
        <nav class="navigation" [class.open]="isMenuOpen">
          <ul class="nav-list">
            <li class="nav-item">
              <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">Home</a>
            </li>
            <li class="nav-item">
              <a routerLink="/projects" routerLinkActive="active" class="nav-link">Projects</a>
            </li>
            <li class="nav-item">
              <a routerLink="/about" routerLinkActive="active" class="nav-link">About</a>
            </li>
            <li class="nav-item">
              <a routerLink="/contact" routerLinkActive="active" class="nav-link">Contact</a>
            </li>
          </ul>
        </nav>
        
        <div class="header-actions">
          <button class="cta-button" (click)="scheduleVisit()">Schedule Visit</button>
          <button class="mobile-menu-button" (click)="toggleMenu()">
            <span class="menu-icon" [class.open]="isMenuOpen"></span>
          </button>
        </div>
      </div>
    </header>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isMenuOpen = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
  
  scheduleVisit() {
    this.router.navigate(['/schedule-visit']);
  }
}