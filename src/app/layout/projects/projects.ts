import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService, Project } from '../../shared/services/project.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {
  error: string | null = null;

  constructor(public projectService: ProjectService) {}

  ngOnInit(): void {
    this.projectService.fetchAll();
  }

  trackByProjectId(index: number, project: Project): string | undefined {
    return project._id;
  }
};
