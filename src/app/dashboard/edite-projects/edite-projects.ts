import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectService, Project } from '../../shared/services/project.service';
import { ConfirmationModalComponent } from '../../shared/components/confirmation-modal/confirmation-modal';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-edite-projects',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmationModalComponent],
  templateUrl: './edite-projects.html',
  styleUrl: './edite-projects.css'
})
export class EditeProjects implements OnInit, OnDestroy {
  projectForm!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isEditMode = false;
  editingId: string | null = null;

  showDeleteConfirm = false;
  deleteConfirmData: { id: string; title: string } | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    public projectService: ProjectService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.projectService.fetchAll();
    this.projectService.editMode$.pipe(takeUntil(this.destroy$)).subscribe((project) => {
      if (project) {
        this.isEditMode = true;
        this.editingId = project._id || null;
        this.projectForm.patchValue(project);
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
    this.projectForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      image: [''],
      githubLink: ['', Validators.pattern(/^https?:\/\/.+|^$/)],
      liveLink: ['', Validators.pattern(/^https?:\/\/.+|^$/)]
    });
  }

  onSubmit(): void {
    if (this.projectForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    if (this.isEditMode && this.editingId) {
      this.projectService.updateProject(this.editingId, this.projectForm.value).subscribe({
        next: () => {
          this.successMessage = 'Project updated successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error updating project:', err);
          this.errorMessage = 'Failed to update project';
          this.isSubmitting = false;
        }
      });
    } else {
      this.projectService.createProject(this.projectForm.value).subscribe({
        next: () => {
          this.successMessage = 'Project added successfully!';
          this.isSubmitting = false;
          this.resetForm();
          setTimeout(() => (this.successMessage = null), 3000);
        },
        error: (err) => {
          console.error('Error creating project:', err);
          this.errorMessage = 'Failed to add project';
          this.isSubmitting = false;
        }
      });
    }
  }

  onEdit(project: Project): void {
    this.projectService.setEditMode(project);
  }

  onDeleteClick(project: Project): void {
    this.deleteConfirmData = { id: project._id || '', title: project.title };
    this.showDeleteConfirm = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteConfirmData) return;
    this.projectService.deleteProject(this.deleteConfirmData.id).subscribe({
      next: () => {
        this.showDeleteConfirm = false;
        this.deleteConfirmData = null;
      },
      error: (err) => {
        console.error('Error deleting project:', err);
        this.errorMessage = 'Failed to delete project';
        this.showDeleteConfirm = false;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteConfirm = false;
    this.deleteConfirmData = null;
  }

  private resetForm(): void {
    this.projectForm.reset();
    this.isEditMode = false;
    this.editingId = null;
    this.projectService.setEditMode(null);
  }

  resetFormClick(): void {
    this.resetForm();
  }

  trackByProjectId(index: number, project: Project): string | undefined {
    return project._id;
  }
}


