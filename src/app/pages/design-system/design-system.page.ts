import { Component } from '@angular/core';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-design-system',
  standalone: true,
  imports: [ProjectCardComponent],
  template: `
    <div class="design-system-page">
      <div class="container">
        <h1 class="page-title">Design System</h1>
        <p class="page-subtitle">Reusable components and design patterns that create a consistent user experience</p>
        
        <!-- Components Section -->
        <section class="section">
          <h2>Reusable Components</h2>
          
          <div class="component-showcase">
            <h3>Project Card</h3>
            <p>A flexible card component for displaying project information with image, status, and key details.</p>
            
            <div class="preview">
              <app-project-card [project]="sampleProject"></app-project-card>
            </div>
            
            <div class="usage">
              <h4>Usage:</h4>
              <pre><code>&lt;app-project-card [project]="project"&gt;&lt;/app-project-card&gt;</code></pre>
            </div>
          </div>
          
          <div class="component-showcase">
            <h3>Badges</h3>
            <p>Small status indicators for showing project status with color-coded meanings.</p>
            
            <div class="preview">
              <span class="badge ongoing">Ongoing</span>
              <span class="badge completed">Completed</span>
            </div>
            
            <div class="usage">
              <h4>Usage:</h4>
              <pre><code>&lt;span class="badge ongoing"&gt;Ongoing&lt;/span&gt;
&lt;span class="badge completed"&gt;Completed&lt;/span&gt;</code></pre>
            </div>
          </div>
          
          <div class="component-showcase">
            <h3>Filter Pills</h3>
            <p>Interactive elements for filtering and navigation with hover and active states.</p>
            
            <div class="preview">
              <a href="#" class="filter-pill">Gachibowli</a>
              <a href="#" class="filter-pill active">Kukatpally</a>
            </div>
            
            <div class="usage">
              <h4>Usage:</h4>
              <pre><code>&lt;a href="#" class="filter-pill"&gt;Gachibowli&lt;/a&gt;
&lt;a href="#" class="filter-pill active"&gt;Kukatpally&lt;/a&gt;</code></pre>
            </div>
          </div>
          
          <div class="component-showcase">
            <h3>Stat Chips</h3>
            <p>Compact elements for displaying numerical data with clear value and label separation.</p>
            
            <div class="preview">
              <div class="stat-chip">
                <span class="stat-value">45</span>
                <span class="stat-label">Floors</span>
              </div>
              <div class="stat-chip">
                <span class="stat-value">894</span>
                <span class="stat-label">Units</span>
              </div>
            </div>
            
            <div class="usage">
              <h4>Usage:</h4>
              <pre><code>&lt;div class="stat-chip"&gt;
  &lt;span class="stat-value"&gt;45&lt;/span&gt;
  &lt;span class="stat-label"&gt;Floors&lt;/span&gt;
&lt;/div&gt;</code></pre>
            </div>
          </div>
        </section>
        
        <!-- Responsive Rules Section -->
        <section class="section">
          <h2>Responsive Rules</h2>
          
          <div class="rules">
            <div class="rule">
              <h3>Grid Layout</h3>
              <p>Project cards use a responsive grid that adapts to screen size:</p>
              <ul>
                <li>📱 Mobile: 1 column</li>
                <li>💻 Tablet: 2 columns</li>
                <li>🖥️ Desktop: 3 columns</li>
              </ul>
            </div>
            
            <div class="rule">
              <h3>Typography Scaling</h3>
              <p>Font sizes adjust based on viewport:</p>
              <ul>
                <li>Headings scale down on mobile devices</li>
                <li>Base font size: 16px on desktop, 14px on mobile</li>
                <li>Line heights adjusted for readability</li>
              </ul>
            </div>
            
            <div class="rule">
              <h3>Navigation</h3>
              <p>Main navigation transforms on smaller screens:</p>
              <ul>
                <li>Desktop: Horizontal navigation bar</li>
                <li>Mobile: Collapsible menu with hamburger icon</li>
                <li>Smooth transitions between states</li>
              </ul>
            </div>
          </div>
        </section>
        
        <!-- Design Principles Section -->
        <section class="section">
          <h2>Design Principles</h2>
          
          <div class="rules">
            <div class="rule">
              <h3>Consistency</h3>
              <p>Maintaining uniformity across all components and interactions:</p>
              <ul>
                <li>Unified color palette and typography</li>
                <li>Consistent spacing and alignment</li>
                <li>Standardized button and input styles</li>
              </ul>
            </div>
            
            <div class="rule">
              <h3>Accessibility</h3>
              <p>Ensuring the application is usable by everyone:</p>
              <ul>
                <li>Proper contrast ratios for text</li>
                <li>Keyboard navigation support</li>
                <li>Semantic HTML structure</li>
                <li>ARIA labels where appropriate</li>
              </ul>
            </div>
            
            <div class="rule">
              <h3>Performance</h3>
              <p>Optimizing for fast loading and smooth interactions:</p>
              <ul>
                <li>Efficient component rendering</li>
                <li>Lazy loading for non-critical resources</li>
                <li>Optimized images and assets</li>
                <li>Minimal JavaScript bundle size</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styleUrls: ['./design-system.page.scss']
})
export class DesignSystemPage {
  sampleProject: Project = {
    id: 'sample',
    name: 'Sample Project',
    location: 'Gachibowli, Hyderabad',
    locationArea: 'Gachibowli',
    bhkMix: '2 & 3 BHK',
    status: 'Ongoing',
    possessionDate: 'Dec 2025',
    siteArea: '2.5 acres',
    floors: 30,
    units: 240,
    highlights: [
      'Premium amenities',
      'Strategic location'
    ],
    connectivity: [
      'ORR, Financial District',
      'Gachibowli IT hub'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    officialUrl: '/sample'
  };
}