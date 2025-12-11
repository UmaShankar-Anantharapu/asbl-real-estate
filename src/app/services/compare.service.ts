import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class CompareService {
  private selectedProjects: Project[] = [];
  private selectedProjectsSubject = new BehaviorSubject<Project[]>([]);
  
  selectedProjects$ = this.selectedProjectsSubject.asObservable();
  
  // Add a project to compare (up to 3)
  addProject(project: Project): boolean {
    // Check if project is already selected
    if (this.selectedProjects.some(p => p.id === project.id)) {
      return true; // Already selected
    }
    
    // Check if we've reached the limit
    if (this.selectedProjects.length >= 3) {
      return false; // Limit reached
    }
    
    // Add project and notify subscribers
    this.selectedProjects.push(project);
    this.selectedProjectsSubject.next([...this.selectedProjects]);
    return true;
  }
  
  // Remove a project from compare
  removeProject(projectId: string): void {
    this.selectedProjects = this.selectedProjects.filter(p => p.id !== projectId);
    this.selectedProjectsSubject.next([...this.selectedProjects]);
  }
  
  // Check if a project is selected for comparison
  isProjectSelected(projectId: string): boolean {
    return this.selectedProjects.some(p => p.id === projectId);
  }
  
  // Get selected projects
  getSelectedProjects(): Project[] {
    return [...this.selectedProjects];
  }
  
  // Clear all selected projects
  clearSelection(): void {
    this.selectedProjects = [];
    this.selectedProjectsSubject.next([]);
  }
  
  // Get count of selected projects
  getSelectedCount(): number {
    return this.selectedProjects.length;
  }
}