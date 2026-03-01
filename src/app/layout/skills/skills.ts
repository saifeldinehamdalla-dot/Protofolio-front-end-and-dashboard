import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService, Skill } from '../../shared/services/skill.service';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements OnInit {
  error: string | null = null;

  constructor(public skillService: SkillService) {}

  ngOnInit(): void {
    this.skillService.fetchAll();
  }

  getSkillWidth(level: number): string {
    return `${level}%`;
  }

  trackBySkillId(index: number, skill: Skill): string | undefined {
    return skill._id;
  }
}

