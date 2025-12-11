import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { FilterBarComponent } from '../../components/filter-bar/filter-bar.component';
import { CompareService } from '../../services/compare.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgIf, NgFor, ProjectCardComponent, FilterBarComponent],
  template: `
    <div class="projects-page">
      <div class="container">
        <h1 class="page-title">ASBL Projects</h1>
        <p class="page-subtitle">Explore our landmark apartment developments across Hyderabad</p>
        
        <app-filter-bar 
          (search)="onSearch($event)"
          (locationFilter)="onLocationFilter($event)"
          (bhkFilter)="onBhkFilter($event)"
          (statusFilter)="onStatusFilter($event)"
          (sort)="onSort($event)"
          (clearFilters)="clearFilters()">
        </app-filter-bar>
        
        <div class="results-info" *ngIf="hasActiveFilters()">
          <button class="clear-filters-btn" (click)="clearFilters()">
            Clear all filters
          </button>
        </div>
        
        <div class="projects-grid" *ngIf="filteredProjects.length > 0; else noProjects">
          <div 
            class="project-card-wrapper"
            *ngFor="let project of filteredProjects; trackBy: trackByProjectId">
            <app-project-card 
              [project]="project"
              (cardClick)="viewProjectDetails($event)">
            </app-project-card>
          </div>
        </div>
        
        <ng-template #noProjects>
          <div class="no-projects">
            <h3>No projects found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button (click)="clearFilters()" class="clear-filters-btn">Clear all filters</button>
          </div>
        </ng-template>
      </div>
      
      <!-- Floating Compare Bar -->
      <div class="floating-compare-bar" *ngIf="selectedProjects.length > 0">
        <div class="selected-count">
          {{ selectedProjects.length }}/3 projects selected
        </div>
        <div class="selected-projects">
          <span class="project-badge" *ngFor="let project of selectedProjects">
            {{ project.name }}
            <button class="remove-btn" (click)="removeFromCompare(project.id)">×</button>
          </span>
        </div>
        <div class="compare-actions">
          <button class="compare-btn" (click)="goToCompare()" [disabled]="selectedProjects.length < 2">
            Compare Projects
          </button>
          <button class="clear-all-btn" (click)="clearAllCompare()">
            Clear All
          </button>
        </div>
      </div>
    </div>
    
    `,  styleUrls: ['./projects.page.scss']
})
export class ProjectsPage implements OnInit {
  allProjects: Project[] = [];
  filteredProjects: Project[] = [];
  selectedProjects: Project[] = [];
  
  private currentFilters = {
    search: '',
    location: '',
    bhk: '',
    status: '',
    sort: 'name'
  };

  constructor(
    private projectService: ProjectService,
    private compareService: CompareService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.allProjects = this.projectService.getAllProjects();
    this.filteredProjects = [...this.allProjects];
    
    // Subscribe to compare service to get selected projects
    this.compareService.selectedProjects$.subscribe(projects => {
      this.selectedProjects = projects;
    });
    
    // Check for query params to apply initial filters
    this.route.queryParams.subscribe(params => {
      if (params['location']) {
        this.currentFilters.location = params['location'];
        this.applyFilters();
      }
    });
  }

  onSearch(query: string) {
    this.currentFilters.search = query;
    this.applyFilters();
  }

  onLocationFilter(location: string) {
    this.currentFilters.location = location;
    this.applyFilters();
  }

  onBhkFilter(bhk: string) {
    this.currentFilters.bhk = bhk;
    this.applyFilters();
  }

  onStatusFilter(status: string) {
    this.currentFilters.status = status;
    this.applyFilters();
  }

  onSort(sort: string) {
    this.currentFilters.sort = sort;
    this.applyFilters();
  }

  hasActiveFilters(): boolean {
    return !!this.currentFilters.search || 
           !!this.currentFilters.location || 
           !!this.currentFilters.bhk || 
           !!this.currentFilters.status;
  }

  applyFilters() {
    let result = [...this.allProjects];
    
    // Apply search filter
    if (this.currentFilters.search) {
      result = result.filter(project => 
        project.name.toLowerCase().includes(this.currentFilters.search.toLowerCase()) ||
        project.location.toLowerCase().includes(this.currentFilters.search.toLowerCase())
      );
    }
    
    // Apply location filter
    if (this.currentFilters.location) {
      result = result.filter(project => 
        project.locationArea.toLowerCase().includes(this.currentFilters.location.toLowerCase())
      );
    }
    
    // Apply BHK filter
    if (this.currentFilters.bhk) {
      result = result.filter(project => 
        project.bhkMix.includes(this.currentFilters.bhk)
      );
    }
    
    // Apply status filter
    if (this.currentFilters.status) {
      result = result.filter(project => 
        project.status === this.currentFilters.status
      );
    }
    
    // Apply sorting
    result.sort((a, b) => {
      switch (this.currentFilters.sort) {
        case 'possession':
          const dateA = a.possessionDate || '';
          const dateB = b.possessionDate || '';
          return dateA.localeCompare(dateB);
        case 'location':
          return a.locationArea.localeCompare(b.locationArea);
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    this.filteredProjects = result;
  }

  clearFilters() {
    this.currentFilters = {
      search: '',
      location: '',
      bhk: '',
      status: '',
      sort: 'name'
    };
    this.filteredProjects = [...this.allProjects];
  }

  viewProjectDetails(projectId: string) {
    this.router.navigate(['/projects', projectId]);
  }

  trackByProjectId(index: number, project: Project): string {
    return project.id;
  }
  
  // Compare functionality
  removeFromCompare(projectId: string) {
    this.compareService.removeProject(projectId);
  }
  
  clearAllCompare() {
    this.compareService.clearSelection();
  }
  
  goToCompare() {
    this.router.navigate(['/compare']);
  }
}