import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [],
  template: `
    <div class="filter-bar">
      <div class="search-container">
        <input 
          type="text" 
          placeholder="Search projects..." 
          class="search-input"
          (input)="onSearch($event)">
      </div>
      
      <div class="filters">
        <select class="filter-select" (change)="onLocationFilter($event)">
          <option value="">All Locations</option>
          <option value="Gachibowli">Gachibowli</option>
          <option value="Kukatpally">Kukatpally</option>
          <option value="Financial District">Financial District</option>
          <option value="Kokapet">Kokapet</option>
          <option value="Pocharam">Pocharam</option>
        </select>
        
        <select class="filter-select" (change)="onBhkFilter($event)">
          <option value="">All BHK</option>
          <option value="2">2 BHK</option>
          <option value="3">3 BHK</option>
          <option value="3.5">3.5 BHK</option>
          <option value="4">4 BHK</option>
        </select>
        
        <select class="filter-select" (change)="onStatusFilter($event)">
          <option value="">All Status</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>
        
        <select class="filter-select" (change)="onSort($event)">
          <option value="name">Sort by Name</option>
          <option value="possession">Possession Date</option>
          <option value="location">Location</option>
        </select>
        
        <button class="clear-filters-btn" (click)="onClearFilters()">
          <span>✕</span> Clear Filters
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./filter-bar.component.scss']
})
export class FilterBarComponent {
  @Output() search = new EventEmitter<string>();
  @Output() locationFilter = new EventEmitter<string>();
  @Output() bhkFilter = new EventEmitter<string>();
  @Output() statusFilter = new EventEmitter<string>();
  @Output() sort = new EventEmitter<string>();
  @Output() clearFilters = new EventEmitter<void>();

  onSearch(event: any) {
    this.search.emit(event.target.value);
  }

  onLocationFilter(event: any) {
    this.locationFilter.emit(event.target.value);
  }

  onBhkFilter(event: any) {
    this.bhkFilter.emit(event.target.value);
  }

  onStatusFilter(event: any) {
    this.statusFilter.emit(event.target.value);
  }

  onSort(event: any) {
    this.sort.emit(event.target.value);
  }

  onClearFilters() {
    this.clearFilters.emit();
  }
}