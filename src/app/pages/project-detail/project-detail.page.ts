import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [NgIf, NgFor, ProjectCardComponent],
  template: `
    <div class="project-detail-page" *ngIf="project; else notFound">
      <div class="container">
        <!-- Back button -->
        <button (click)="goBack()" class="back-button">
          ← Back to Projects
        </button>
        
        <!-- Project Header -->
        <div class="project-header">
          <div class="project-image" *ngIf="project.imageUrl; else imagePlaceholder">
            <img [src]="project.imageUrl" alt="{{ project.name }}" loading="eager">
          </div>
          <ng-template #imagePlaceholder>
            <div class="image-placeholder">
              🏗️
            </div>
          </ng-template>
          
          <div class="project-info">
            <h1>{{ project.name }}</h1>
            <p class="location">{{ project.location }}</p>
            <div class="project-tags">
              <span class="status-badge" [class.completed]="project.status === 'Completed'">
                {{ project.status }}
              </span>
              <span class="bhk-tag">{{ project.bhkMix }}</span>
              <span class="area-tag" *ngIf="project.siteArea">{{ project.siteArea }}</span>
            </div>
            
            <div class="project-actions">
              <button class="primary-btn" (click)="scheduleVisit()">
                Schedule Site Visit
              </button>
              <button class="secondary-btn" *ngIf="project.brochureUrl">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
        
        <!-- Project Highlights -->
        <div class="project-highlights">
          <h3>Project Highlights</h3>
          <ul>
            <li *ngFor="let highlight of project.highlights">
              {{ highlight }}
            </li>
          </ul>
        </div>
        
        <div class="connectivity-section" *ngIf="project.connectivity && project.connectivity.length > 0">
          <h3>Connectivity</h3>
          <div class="connectivity-grid">
            <div class="connectivity-item" *ngFor="let item of project.connectivity">
              {{ item }}
            </div>
          </div>
        </div>
        
        <div class="investment-potential">
          <h3>Investment Potential</h3>
          <div class="potential-stats">
            <div class="stat-card">
              <div class="stat-value">15-20%</div>
              <div class="stat-label">Annual Appreciation</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">₹{{ calculateInvestmentValue() }}L*</div>
              <div class="stat-label">Projected Value</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ project.status === 'Completed' ? 'Immediate' : project.possessionDate }}</div>
              <div class="stat-label">Possession</div>
            </div>
          </div>
          <p class="disclaimer">*Estimated values based on market trends. Actual returns may vary.</p>
        </div>
        
        <div class="specifications" *ngIf="project.siteArea || project.floors || project.units">
          <h3>Specifications</h3>
          <div class="specs-grid">
            <div class="spec-item" *ngIf="project.siteArea">
              <strong>Site Area:</strong> {{ project.siteArea }}
            </div>
            <div class="spec-item" *ngIf="project.floors">
              <strong>Floors:</strong> {{ project.floors }}
            </div>
            <div class="spec-item" *ngIf="project.units">
              <strong>Total Units:</strong> {{ project.units }}
            </div>
          </div>
        </div>
        
        <!-- Amenities Section -->
        <section class="amenities-section" *ngIf="project.amenities && project.amenities.length > 0">
          <h2>Amenities</h2>
          <div class="amenities-grid">
            <div class="amenity-card" *ngFor="let amenity of project.amenities">
              <div class="amenity-icon">✓</div>
              <span>{{ amenity }}</span>
            </div>
          </div>
        </section>
        
        <!-- Floor Plans Section -->
        <section class="floor-plans-section" *ngIf="project.floorPlans && project.floorPlans.length > 0">
          <h2>Floor Plans</h2>
          <div class="floor-plans-grid">
            <div class="floor-plan-card" *ngFor="let plan of project.floorPlans; let i = index">
              <div class="plan-image">
                <img [src]="plan.imageUrl || 'https://placehold.co/300x200?text=Floor+Plan'" 
                     [alt]="plan.type" 
                     (error)="handleImageError($event)">
              </div>
              <div class="plan-info">
                <h3>{{ plan.type }}</h3>
                <p class="plan-size">{{ plan.size }}</p>
                <button class="view-btn" (click)="viewFloorPlan(plan)">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </section>
        
        <!-- Similar Projects Section -->
        <section class="similar-projects-section" *ngIf="similarProjects.length > 0">
          <h2>Similar Projects</h2>
          <div class="similar-projects-grid">
            <app-project-card 
              *ngFor="let project of similarProjects" 
              [project]="project"
              (click)="viewProjectDetails(project.id)">
            </app-project-card>
          </div>
        </section>
      </div>
    </div>
    
    <ng-template #notFound>
      <div class="not-found">
        <h2>Project Not Found</h2>
        <p>The project you're looking for doesn't exist or has been removed.</p>
        <button (click)="goBack()" class="back-button">← Back to Projects</button>
      </div>
    </ng-template>
  `,
  styleUrls: ['./project-detail.page.scss']
})
export class ProjectDetailPage implements OnInit {
  project: Project | undefined;
  similarProjects: Project[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService
  ) {}

  ngOnInit() {
    const projectId = this.route.snapshot.paramMap.get('id');
    if (projectId) {
      this.project = this.projectService.getProjectById(projectId);
      if (this.project) {
        // Get similar projects (same location area)
        this.similarProjects = this.projectService.getProjectsByLocation(this.project.locationArea)
          .filter((p: Project) => p.id !== this.project!.id)
          .slice(0, 3);
      }
    }
  }
  
  goBack() {
    this.router.navigate(['/projects']);
  }
  
  viewProjectDetails(projectId: string) {
    this.router.navigate(['/projects', projectId]);
  }
  
  viewFloorPlan(plan: any) {
    // In a real app, this would open a modal or navigate to a floor plan viewer
    alert(`Viewing floor plan for ${plan.type} (${plan.size})`);
  }
  
  handleImageError(event: any) {
    event.target.src = 'https://placehold.co/300x200?text=Floor+Plan+Not+Available';
  }
  
  calculateInvestmentValue(): number {
    // Simple calculation based on project price range
    if (this.project?.priceRange) {
      // Extract numeric values from price range (e.g., "₹1.2 - 1.8 Cr")
      const match = this.project.priceRange.match(/₹([\d.]+).*?([\d.]+)/);
      if (match) {
        const minValue = parseFloat(match[1]);
        const maxValue = parseFloat(match[2]);
        const avgValue = (minValue + maxValue) / 2;
        // Project 20% appreciation over 3 years
        return Math.round(avgValue * 1.2 * 10) / 10;
      }
    }
    return 0;
  }
  
  scheduleVisit() {
    // Navigate to schedule visit page with project pre-selected
    this.router.navigate(['/schedule-visit'], { 
      queryParams: { project: this.project?.id } 
    });
  }
}