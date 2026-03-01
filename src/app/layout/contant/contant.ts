import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService, Contact } from '../../shared/services/contact.service';

@Component({
  selector: 'app-contant',
  imports: [CommonModule, FormsModule],
  templateUrl: './contant.html',
  styleUrl: './contant.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contant {
  contact: Contact = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  isSubmitting = false;
  submitMessage: string | null = null;
  submitError: string | null = null;

  constructor(private contactService: ContactService) {}

  submitForm(): void {
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      this.submitError = 'Please fill in all required fields';
      return;
    }
//////متعملش كدا تاني

    // this.isSubmitting = true;
    this.submitMessage = null;
    this.submitError = null;

    this.contactService.sendContact(this.contact).subscribe({
      next: () => {
        this.submitMessage = 'Message sent successfully!';
        this.contact = { name: '', email: '', phone: '', message: '' };
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Error sending contact:', err);
        this.submitError = 'Failed to send message. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}

