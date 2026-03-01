import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AboutService, About } from '../../shared/services/about.service';
import { ConfirmationModalComponent } from '../../shared/components/confirmation-modal/confirmation-modal';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-edite-about',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmationModalComponent],
  templateUrl: './edite-about.html',
  styleUrl: './edite-about.css'
})
export class EditeAbout implements OnInit, OnDestroy {
  aboutForm!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isEditMode = false;
  editingId: string | null = null;

  showDeleteConfirm = false;
  deleteConfirmData: { id: string; title: string } | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    public aboutService: AboutService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.aboutService.fetchAll();
    this.aboutService.editMode$.pipe(takeUntil(this.destroy$)).subscribe((about) => {
      if (about) {
        this.isEditMode = true;
        this.editingId = about._id || null;
        this.aboutForm.patchValue(about);
      } else {
        this.resetForm();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.aboutForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.aboutForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    if (this.isEditMode && this.editingId) {
      this.aboutService.updateAbout(this.editingId, this.aboutForm.value).subscribe({
        next: () => {
          this.successMessage = 'About section updated successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error updating about:', err);
          this.errorMessage = 'Failed to update about';
          this.isSubmitting = false;
        }
      });
    } else {
      this.aboutService.createAbout(this.aboutForm.value).subscribe({
        next: () => {
          this.successMessage = 'About section added successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error creating about:', err);
          this.errorMessage = 'Failed to add about';
          this.isSubmitting = false;
        }
      });
    }
  }

  onEdit(about: About): void {
    this.aboutService.setEditMode(about);
  }

  onDeleteClick(about: About): void {
    this.deleteConfirmData = { id: about._id || '', title: about.title };
    this.showDeleteConfirm = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteConfirmData) return;
    this.aboutService.deleteAbout(this.deleteConfirmData.id).subscribe({
      next: () => {
        this.showDeleteConfirm = false;
        this.deleteConfirmData = null;
      },
      error: (err) => {
        console.error('Error deleting about:', err);
        this.errorMessage = 'Failed to delete about';
        this.showDeleteConfirm = false;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteConfirm = false;
    this.deleteConfirmData = null;
  }

  private resetForm(): void {
    this.aboutForm.reset();
    this.isEditMode = false;
    this.editingId = null;
    this.aboutService.setEditMode(null);
  }

  resetFormClick(): void {
    this.resetForm();
  }

  trackByAboutId(index: number, about: About): string | undefined {
    return about._id;
  }
}

