import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about-page">
      <div class="container">
        <h1 class="page-title">About ASBL & This App</h1>
        
        <!-- About ASBL Section -->
        <section class="about-section">
          <h2>About ASBL</h2>
          <div class="content-card">
            <p>
              ASBL is a Hyderabad-based real estate developer specializing in creating high-rise gated communities 
              that blend modern architectural design with sustainable living. With a strong focus on quality 
              construction and innovative urban planning, ASBL has established itself as a trusted name in the 
              premium residential segment across key locations in Hyderabad.
            </p>
            <p>
              Their portfolio includes landmark projects in prime locations such as Gachibowli, Kukatpally, 
              Financial District, Kokapet, and Pocharam. Each development is designed to offer residents a 
              sophisticated lifestyle with world-class amenities, strategic connectivity, and thoughtful 
              community spaces.
            </p>
          </div>
        </section>
        
        <!-- About This App Section -->
        <section class="about-section">
          <h2>About This App</h2>
          <div class="content-card">
            <p>
              This application is a demonstration project built as part of the ASBL hiring process. It showcases 
              my understanding of user-centered design, product thinking, and clean engineering practices. 
              The app serves as a project explorer that allows potential buyers to quickly browse and compare 
              ASBL's apartment projects.
            </p>
            
            <h3>Tech Stack</h3>
            <p>
              The application is built with modern web technologies including:
            </p>
            <ul class="tech-list">
              <li>Angular 19 with standalone components</li>
              <li>TypeScript for type-safe development</li>
              <li>SCSS for responsive styling</li>
              <li>Component-based architecture for reusability</li>
              <li>Responsive design principles for all device sizes</li>
            </ul>
            
            <h3>Architecture</h3>
            <p>
              The app follows a modular architecture with clear separation of concerns:
            </p>
            <ul class="tech-list">
              <li>Reusable UI components for consistent design</li>
              <li>Service layer for data management</li>
              <li>Route-based lazy loading for performance</li>
              <li>Stateless components for predictability</li>
            </ul>
          </div>
        </section>
        
        <!-- Team Section -->
        <section class="about-section">
          <h2>Meet the Developer</h2>
          <div class="team-section">
            <div class="team-member">
              <div class="member-avatar">👨‍💻</div>
              <h3 class="member-name">Full Stack Developer</h3>
              <p class="member-role">Frontend Specialist</p>
              <p class="member-bio">
                Passionate about creating beautiful, functional user interfaces with modern web technologies. 
                Focused on delivering exceptional user experiences through clean code and thoughtful design.
              </p>
            </div>
          </div>
        </section>
        
        <!-- Future Improvements Section -->
        <section class="about-section">
          <h2>How to Extend This</h2>
          <div class="content-card">
            <p>
              While this demo focuses on the core requirements, here are some enhancements that could be 
              implemented in a production version:
            </p>
            <ul class="improvements-list">
              <li>User authentication for buyers to save favorite projects</li>
              <li>Real construction progress feeds with photo updates</li>
              <li>Interactive map integration for location visualization</li>
              <li>Advanced comparison tool for side-by-side project analysis</li>
              <li>Notification system for project updates and launches</li>
              <li>Integration with CRM systems for lead management</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  `,
  styleUrls: ['./about.page.scss']
})
export class AboutPage {}