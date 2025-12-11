import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';
import { Project } from '../../models/project.model';
import { CompareService } from '../../services/compare.service';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="project-card" (click)="onCardClick($event)">
      <div class="card-image" *ngIf="project.imageUrl; else imagePlaceholder">
        <img [src]="project.imageUrl" [alt]="project.name" loading="lazy">
        <div class="price-tag" *ngIf="project.priceRange">
          {{ project.priceRange }}
        </div>
      </div>
      <ng-template #imagePlaceholder>
        <div class="image-placeholder">
          🏗️
        </div>
      </ng-template>
      
      <div class="card-header">
        <h3 class="project-name">{{ project.name }}</h3>
        <span class="status-badge" [class.completed]="project.status === 'Completed'">
          {{ project.status }}
        </span>
      </div>
      
      <div class="card-body">
        <p class="location">{{ project.location }}</p>
        <p class="bhk-mix">{{ project.bhkMix }} BHK</p>
        <div class="possession-info" *ngIf="project.possessionDate">
          <span>Possession: {{ project.possessionDate }}</span>
        </div>
        <div class="project-type" *ngIf="project.projectType">
          {{ project.projectType }}
        </div>
      </div>
      
      <div class="card-footer">
        <div class="compare-checkbox">
          <input 
            type="checkbox" 
            [id]="'compare-' + project.id"
            [checked]="isSelected"
            (change)="toggleCompare($event)">
          <label [for]="'compare-' + project.id" (click)="onLabelClick($event)">Compare</label>
        </div>
        <button class="view-details-btn">View Details</button>
      </div>
    </div>
  `,
  styleUrls: ['./project-card.component.scss']
})
export class ProjectCardComponent implements OnInit {
  @Input() project!: Project;
  @Output() cardClick = new EventEmitter<string>();
  isSelected = false;
  
  constructor(private compareService: CompareService) {}
  
  ngOnInit() {
    this.compareService.selectedProjects$.subscribe(projects => {
      this.isSelected = projects.some(p => p.id === this.project.id);
    });
  }
  
  onCardClick(event: Event) {
    // Only emit the card click if it's not coming from the compare checkbox or label
    const target = event.target as HTMLElement;
    if (!target.closest('.compare-checkbox')) {
      this.cardClick.emit(this.project.id);
    }
  }
  
  onLabelClick(event: Event) {
    // Prevent the label click from propagating to the card
    event.preventDefault();
    event.stopPropagation();
  }
  
  toggleCompare(event: Event) {
    // Stop the event from propagating to the parent card click handler
    event.stopPropagation();
    
    if (this.isSelected) {
      this.compareService.removeProject(this.project.id);
    } else {
      const success = this.compareService.addProject(this.project);
      if (!success) {
        // Show a message that max 3 projects can be compared
        alert('You can compare up to 3 projects. Please remove one to add another.');
        return;
      }
    }
    this.isSelected = !this.isSelected;
  }
}