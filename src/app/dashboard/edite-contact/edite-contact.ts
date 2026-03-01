import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService, Contact } from '../../shared/services/contact.service';
import { ConfirmationModalComponent } from '../../shared/components/confirmation-modal/confirmation-modal';

@Component({
  selector: 'app-edite-contact',
  imports: [CommonModule, FormsModule, ConfirmationModalComponent],
  templateUrl: './edite-contact.html',
  styleUrl: './edite-contact.css'
})
export class EditeContact implements OnInit {
  error: string | null = null;
  showDeleteConfirm = false;
  deleteConfirmData: { id: string; name: string } | null = null;

  constructor(public contactService: ContactService) {}

  ngOnInit(): void {
    this.contactService.fetchAll();
  }

  onDeleteClick(contact: Contact): void {
    this.deleteConfirmData = { id: contact._id || '', name: contact.name };
    this.showDeleteConfirm = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteConfirmData) return;

    this.contactService.deleteContact(this.deleteConfirmData.id).subscribe({
      next: () => {
        this.showDeleteConfirm = false;
        this.deleteConfirmData = null;
      },
      error: (err) => {
        console.error('Error deleting contact:', err);
        this.error = 'Failed to delete contact';
        this.showDeleteConfirm = false;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteConfirm = false;
    this.deleteConfirmData = null;
  }

  trackByContactId(index: number, contact: Contact): string | undefined {
    return contact._id;
  }
}
