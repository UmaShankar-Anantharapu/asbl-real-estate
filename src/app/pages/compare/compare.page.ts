import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Project } from '../../models/project.model';
import { CompareService } from '../../services/compare.service';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [NgIf, NgFor],
  template: `
    <div class="compare-page">
      <div class="container">
        <div class="page-header">
          <h1>Compare Projects</h1>
          <p>Compare up to 3 ASBL projects side by side</p>
        </div>
        
        <div class="compare-actions">
          <button class="back-btn" (click)="goBack()">← Back to Projects</button>
          <button class="clear-btn" (click)="clearComparison()" *ngIf="projects.length > 0">
            Clear Comparison
          </button>
        </div>
        
        <div class="comparison-table-container">
          <div class="comparison-table" *ngIf="projects.length > 0; else noProjects">
            <!-- Table Header -->
            <div class="table-header">
              <div class="header-cell feature-cell">Feature</div>
              <div class="header-cell project-cell" *ngFor="let project of projects">
                <div class="project-info">
                  <h3>{{ project.name }}</h3>
                  <p>{{ project.location }}</p>
                </div>
              </div>
            </div>
            
            <!-- Location Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Location</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                {{ project.location }}
              </div>
            </div>
            
            <!-- BHK Mix Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Configuration</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                {{ project.bhkMix }}
              </div>
            </div>
            
            <!-- Status Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Status</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                <span class="status-badge" [class.completed]="project.status === 'Completed'">
                  {{ project.status }}
                </span>
              </div>
            </div>
            
            <!-- Possession Date Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Possession Date</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                {{ project.possessionDate || 'N/A' }}
              </div>
            </div>
            
            <!-- Price Range Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Price Range</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                {{ project.priceRange || 'Contact for Price' }}
              </div>
            </div>
            
            <!-- Investment Potential Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Investment Potential</div>
              <div class="data-cell project-cell" *ngFor="let project of projects; let i = index">
                <div class="investment-score">
                  <div class="score-value">{{ calculateInvestmentScore(project) }}</div>
                  <div class="score-label">Appreciation Rate</div>
                </div>
              </div>
            </div>
            
            <!-- Connectivity Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Connectivity</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                <ul class="connectivity-list">
                  <li *ngFor="let item of project.connectivity.slice(0, 3)">{{ item }}</li>
                </ul>
              </div>
            </div>
            
            <!-- Amenities Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Key Amenities</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                <ul class="amenities-list">
                  <li *ngFor="let amenity of project.amenities?.slice(0, 4)">{{ amenity }}</li>
                </ul>
              </div>
            </div>
            
            <!-- Highlights Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Project Highlights</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                <ul class="highlights-list">
                  <li *ngFor="let highlight of project.highlights.slice(0, 3)">{{ highlight }}</li>
                </ul>
              </div>
            </div>
            
            <!-- Best For Row -->
            <div class="table-row">
              <div class="data-cell feature-cell">Best For</div>
              <div class="data-cell project-cell" *ngFor="let project of projects">
                <div class="best-for-notes">
                  <p>{{ getBestForNotes(project) }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <ng-template #noProjects>
            <div class="no-projects-message">
              <h2>No Projects Selected for Comparison</h2>
              <p>Please select projects from the <a routerLink="/projects">projects page</a> to compare.</p>
              <p>You can compare up to 3 projects at a time.</p>
            </div>
          </ng-template>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./compare.page.scss']
})
export class ComparePage implements OnInit, OnDestroy {
  projects: Project[] = [];
  private destroy$ = new Subject<void>();
  
  constructor(
    private compareService: CompareService,
    private router: Router
  ) {}
  
  ngOnInit() {
    this.projects = this.compareService.getSelectedProjects();
  }
  
  goBack() {
    this.router.navigate(['/projects']);
  }
  
  clearComparison() {
    this.compareService.clearSelection();
    this.projects = [];
  }
  
  calculateInvestmentScore(project: Project): number {
    // Calculate an investment score based on project characteristics
    const baseScore = 50; // Base score for all projects
    let score = baseScore;
    
    // Add points for completed projects
    if (project.status === 'Completed') {
      score += 20;
    }
    
    // Add points for projects with good connectivity
    if (project.connectivity.length >= 3) {
      score += 15;
    }
    
    // Add points for projects with a wide range of amenities
    if (project.amenities && project.amenities.length >= 4) {
      score += 15;
    }
    
    // Add points for projects with strong highlights
    if (project.highlights && project.highlights.length >= 3) {
      score += 15;
    }
    
    // Ensure the score is within the range of 0 to 100
    return Math.min(Math.max(score, 0), 100);
  }
  
  getBestForNotes(project: Project): string {
    if (project.status === 'Completed') {
      return 'Immediate possession, move in right away';
    }
    
    if (project.possessionDate) {
      const possessionYear = parseInt(project.possessionDate.split(' ')[1]);
      const currentYear = new Date().getFullYear();
      if (possessionYear <= currentYear + 1) {
        return 'Early possession, great for immediate planning';
      } else if (possessionYear > currentYear + 2) {
        return 'Long term investment opportunity with high appreciation potential';
      }
    }
    
    if (project.amenities && project.amenities.length >= 10) {
      return 'Luxury lifestyle with premium amenities';
    }
    
    if (project.highlights && project.highlights.some(h => h.includes('connectivity') || h.includes('location'))) {
      return 'Strategic location with excellent connectivity';
    }
    
    return 'Well-designed residential project with modern facilities';
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}