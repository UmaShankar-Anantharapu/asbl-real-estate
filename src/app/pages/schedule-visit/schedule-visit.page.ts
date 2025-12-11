import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePickerComponent } from '../../components/date-picker/date-picker.component';

interface ProjectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-schedule-visit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePickerComponent],
  template: `
    <div class="schedule-visit-page">
      <div class="container">
        <div class="page-header">
          <h1>Schedule a Site Visit</h1>
          <p>Fill out the form below to schedule a visit to your preferred project</p>
        </div>
        
        <div class="content-wrapper">
          <div class="form-section">
            <div class="form-card">
              <h2>Visit Details</h2>
              <form [formGroup]="visitForm" (ngSubmit)="onSubmit()">
                <div class="form-group">
                  <label for="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    formControlName="name" 
                    placeholder="Enter your full name"
                    [class.error]="isFieldInvalid('name')">
                  <div class="error-message" *ngIf="isFieldInvalid('name')">
                    {{ getErrorMessage('name') }}
                  </div>
                </div>
                
                <div class="form-row">
                  <div class="form-group">
                    <label for="email">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      formControlName="email" 
                      placeholder="Enter your email"
                      [class.error]="isFieldInvalid('email')">
                    <div class="error-message" *ngIf="isFieldInvalid('email')">
                      {{ getErrorMessage('email') }}
                    </div>
                  </div>
                  
                  <div class="form-group">
                    <label for="phone">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      formControlName="phone" 
                      placeholder="Enter your phone number"
                      [class.error]="isFieldInvalid('phone')">
                    <div class="error-message" *ngIf="isFieldInvalid('phone')">
                      {{ getErrorMessage('phone') }}
                    </div>
                  </div>
                </div>
                
                <div class="form-row">
                  <div class="form-group">
                    <label for="preferredDate">Preferred Date *</label>
                    <app-date-picker
                      id="preferredDate"
                      formControlName="preferredDate"
                      [minDate]="minDate"
                      [hasError]="isFieldInvalid('preferredDate')">
                    </app-date-picker>
                    <div class="error-message" *ngIf="isFieldInvalid('preferredDate')">
                      {{ getErrorMessage('preferredDate') }}
                    </div>
                  </div>
                  
                  <div class="form-group">
                    <label for="preferredTime">Preferred Time *</label>
                    <select 
                      id="preferredTime" 
                      formControlName="preferredTime"
                      [class.error]="isFieldInvalid('preferredTime')">
                      <option value="">Select time slot</option>
                      <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (12:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 7:00 PM)</option>
                    </select>
                    <div class="error-message" *ngIf="isFieldInvalid('preferredTime')">
                      {{ getErrorMessage('preferredTime') }}
                    </div>
                  </div>
                </div>
                
                <div class="form-group">
                  <label for="project">Project of Interest *</label>
                  <select 
                    id="project" 
                    formControlName="project"
                    [class.error]="isFieldInvalid('project')">
                    <option value="">Select a project</option>
                    <option *ngFor="let project of projectOptions" [value]="project.value">
                      {{ project.label }}
                    </option>
                  </select>
                  <div class="error-message" *ngIf="isFieldInvalid('project')">
                    {{ getErrorMessage('project') }}
                  </div>
                </div>
                
                <div class="form-group">
                  <label for="message">Message (Optional)</label>
                  <textarea 
                    id="message" 
                    formControlName="message" 
                    placeholder="Any special requests or questions"
                    rows="4"></textarea>
                </div>
                
                <div class="form-group checkbox-group">
                  <label class="checkbox-label">
                    <input 
                      type="checkbox" 
                      formControlName="termsAccepted">
                    <span class="checkmark"></span>
                    I agree to the <a href="#" target="_blank">Terms & Conditions</a> and <a href="#" target="_blank">Privacy Policy</a> *
                  </label>
                  <div class="error-message" *ngIf="isFieldInvalid('termsAccepted')">
                    {{ getErrorMessage('termsAccepted') }}
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  class="submit-btn" 
                  [disabled]="visitForm.invalid || isSubmitting">
                  <span *ngIf="!isSubmitting">Schedule Visit</span>
                  <span *ngIf="isSubmitting">Scheduling...</span>
                </button>
              </form>
            </div>
          </div>
          
          <div class="info-section">
            <div class="info-card">
              <h3>Why Schedule a Site Visit?</h3>
              <ul class="benefits-list">
                <li class="benefit-item">
                  <span class="icon">🏠</span>
                  <span>Experience the actual layout and space firsthand</span>
                </li>
                <li class="benefit-item">
                  <span class="icon">📍</span>
                  <span>Understand the location and connectivity better</span>
                </li>
                <li class="benefit-item">
                  <span class="icon">👷</span>
                  <span>See the construction progress and quality</span>
                </li>
                <li class="benefit-item">
                  <span class="icon">💡</span>
                  <span>Get answers to all your queries from our experts</span>
                </li>
                <li class="benefit-item">
                  <span class="icon">💰</span>
                  <span>Avail exclusive offers available only for site visitors</span>
                </li>
              </ul>
            </div>
            
            <div class="contact-card">
              <h3>Need Immediate Assistance?</h3>
              <div class="contact-info">
                <div class="contact-item">
                  <span class="icon">📞</span>
                  <div>
                    <h4>Call Us</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div class="contact-item">
                  <span class="icon">📧</span>
                  <div>
                    <h4>Email Us</h4>
                    <p>info&#64;asblprojects.com</p>
                  </div>
                </div>
                <div class="contact-item">
                  <span class="icon">💬</span>
                  <div>
                    <h4>Chat With Us</h4>
                    <p>Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./schedule-visit.page.scss']
})
export class ScheduleVisitPage implements OnInit {
  visitForm: FormGroup;
  isSubmitting = false;
  minDate: string;
  projectOptions: ProjectOption[] = [
    { value: 'spectra', label: 'Spectra - Gachibowli' },
    { value: 'loft', label: 'Loft - Gachibowli' },
    { value: 'landmark', label: 'Landmark - Kukatpally' },
    { value: 'broadway', label: 'Broadway - Financial District' },
    { value: 'spire', label: 'Spire - Kokapet' },
    { value: 'springs', label: 'Springs - Pocharam' }
  ];
  
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.minDate = new Date().toISOString().split('T')[0];
    
    this.visitForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      preferredDate: ['', Validators.required],
      preferredTime: ['', Validators.required],
      project: ['', Validators.required],
      message: [''],
      termsAccepted: [false, Validators.requiredTrue]
    });
  }
  
  ngOnInit() {
    // Check if a project is pre-selected via query params
    this.route.queryParams.subscribe(params => {
      if (params['project']) {
        const project = params['project'];
        // Check if the project exists in our options
        if (this.projectOptions.some(option => option.value === project)) {
          // Use a more robust approach to ensure the form updates
          Promise.resolve().then(() => {
            this.visitForm.patchValue({ project: project });
          });
        }
      }
    });
  }
  
  isFieldInvalid(fieldName: string): boolean {
    const field = this.visitForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
  
  getErrorMessage(fieldName: string): string {
    const field = this.visitForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return 'Name must be at least 2 characters long';
      }
      if (field.errors['pattern']) {
        return 'Please enter a valid 10-digit phone number';
      }
      if (field.errors['requiredTrue']) {
        return 'You must accept the terms and conditions';
      }
    }
    return '';
  }
  
  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone number',
      preferredDate: 'Preferred date',
      preferredTime: 'Preferred time',
      project: 'Project',
      termsAccepted: 'Terms and conditions'
    };
    return labels[fieldName] || fieldName;
  }
  
  onSubmit() {
    if (this.visitForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        alert('Thank you! Your site visit has been scheduled successfully. Our representative will contact you shortly.');
        this.visitForm.reset();
        // Reset the project selection after submission if it was pre-selected
        this.route.queryParams.subscribe(params => {
          if (params['project']) {
            Promise.resolve().then(() => {
              this.visitForm.patchValue({ project: params['project'] });
            });
          }
        });
      }, 2000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.visitForm.controls).forEach(field => {
        const control = this.visitForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
    }
  }
}