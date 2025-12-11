import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgIf, FormsModule],
  template: `
    <div class="contact-page">
      <div class="container">
        <h1 class="page-title">Contact & Feedback</h1>
        
        <div class="contact-content">
          <div class="form-section">
            <h2>Send us a message</h2>
            <form class="contact-form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label for="name">Name</label>
                <input type="text" id="name" name="name" [(ngModel)]="formData.name" required placeholder="Enter your name">
              </div>
              
              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" [(ngModel)]="formData.email" required placeholder="Enter your email">
              </div>
              
              <div class="form-group">
                <label>I'm a:</label>
                <div class="radio-group">
                  <label class="radio-option">
                    <input type="radio" name="userType" value="buyer" [(ngModel)]="formData.userType">
                    🏠 Home Buyer
                  </label>
                  <label class="radio-option">
                    <input type="radio" name="userType" value="recruiter" [(ngModel)]="formData.userType">
                    💼 This is hiring feedback
                  </label>
                </div>
              </div>
              
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" [(ngModel)]="formData.message" rows="6" required placeholder="Enter your message"></textarea>
              </div>
              
              <button type="submit" class="submit-button">Send Message</button>
            </form>
            
            <div class="success-message" *ngIf="showSuccess">
              <p>✅ Thank you for your message! We'll get back to you soon.</p>
            </div>
          </div>
          
          <div class="info-section">
            <h2>Contact Information</h2>
            <div class="contact-info">
              <p>📧 <strong>Email:</strong> info&#64;asbl-projects.com</p>
              <p>📞 <strong>Phone:</strong> +91 98765 43210</p>
              <p>🏢 <strong>Address:</strong> ASBL Towers, Hyderabad, India</p>
            </div>
            
            <h3>For Recruiters</h3>
            <div class="recruiter-info">
              <p>If you're reviewing this application, you can find more information about how this app was built:</p>
              <ul class="info-list">
                <li><a href="https://github.com/yourusername/asbl-projects" target="_blank">🔗 GitHub Repository</a></li>
                <li><a routerLink="/about">📖 About this app</a></li>
              </ul>
              <p>Resume and portfolio available upon request.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./contact.page.scss']
})
export class ContactPage {
  formData = {
    name: '',
    email: '',
    userType: 'buyer',
    message: ''
  };
  
  showSuccess = false;

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // In a real application, this would send to a backend
    this.showSuccess = true;
    
    // Reset form after submission
    setTimeout(() => {
      this.formData = {
        name: '',
        email: '',
        userType: 'buyer',
        message: ''
      };
      this.showSuccess = false;
    }, 5000);
  }
}