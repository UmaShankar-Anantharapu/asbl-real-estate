import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>ASBL Projects</h3>
            <p>Exploring landmark apartment projects in Hyderabad</p>
            <div class="social-links">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">🐦</a>
              <a href="#" class="social-link">📷</a>
              <a href="#" class="social-link">💼</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Navigation</h4>
            <ul class="footer-links">
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/projects">Projects</a></li>
              <li><a routerLink="/about">About</a></li>
              <li><a routerLink="/contact">Contact</a></li>
              <li><a routerLink="/design-system">Design System</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Contact</h4>
            <p>📧 info&#64;asbl-projects.com</p>
            <p>📞 +91 98765 43210</p>
            <p>🏢 ASBL Towers, Hyderabad, India</p>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&#169; 2023 ASBL Projects. This is a demo application for ASBL hiring process.</p>
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {}