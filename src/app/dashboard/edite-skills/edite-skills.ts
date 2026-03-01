import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SkillService, Skill } from '../../shared/services/skill.service';
import { ConfirmationModalComponent } from '../../shared/components/confirmation-modal/confirmation-modal';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-edite-skills',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmationModalComponent],
  templateUrl: './edite-skills.html',
  styleUrl: './edite-skills.css'
})
export class EditeSkills implements OnInit, OnDestroy {
  skillForm!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isEditMode = false;
  editingId: string | null = null;

  showDeleteConfirm = false;
  deleteConfirmData: { id: string; name: string } | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    public skillService: SkillService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.skillService.fetchAll();
    this.skillService.editMode$.pipe(takeUntil(this.destroy$)).subscribe((skill) => {
      if (skill) {
        this.isEditMode = true;
        this.editingId = skill._id || null;
        this.skillForm.patchValue(skill);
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
    this.skillForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      level: [50, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  onSubmit(): void {
    if (this.skillForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    if (this.isEditMode && this.editingId) {
      this.skillService.updateSkill(this.editingId, this.skillForm.value).subscribe({
        next: () => {
          this.successMessage = 'Skill updated successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error updating skill:', err);
          this.errorMessage = 'Failed to update skill';
          this.isSubmitting = false;
        }
      });
    } else {
      this.skillService.createSkill(this.skillForm.value).subscribe({
        next: () => {
          this.successMessage = 'Skill added successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error creating skill:', err);
          this.errorMessage = 'Failed to add skill';
          this.isSubmitting = false;
        }
      });
    }
  }

  onEdit(skill: Skill): void {
    this.skillService.setEditMode(skill);
  }

  onDeleteClick(skill: Skill): void {
    this.deleteConfirmData = { id: skill._id || '', name: skill.name };
    this.showDeleteConfirm = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteConfirmData) return;
    this.skillService.deleteSkill(this.deleteConfirmData.id).subscribe({
      next: () => {
        this.showDeleteConfirm = false;
        this.deleteConfirmData = null;
      },
      error: (err) => {
        console.error('Error deleting skill:', err);
        this.errorMessage = 'Failed to delete skill';
        this.showDeleteConfirm = false;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteConfirm = false;
    this.deleteConfirmData = null;
  }

  private resetForm(): void {
    this.skillForm.reset({ level: 50 });
    this.isEditMode = false;
    this.editingId = null;
    this.skillService.setEditMode(null);
  }

  resetFormClick(): void {
    this.resetForm();
  }

  trackBySkillId(index: number, skill: Skill): string | undefined {
    return skill._id;
  }
}

