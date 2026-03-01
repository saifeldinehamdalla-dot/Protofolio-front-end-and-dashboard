import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-overview',
  imports: [RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
  lastUpdated: string = new Date().toLocaleDateString();
  completeness: number = 85;

  constructor() {
    // Calculate profile completeness based on saved data
    const cvUrl = localStorage.getItem('cvUrl');
    const cvContent = localStorage.getItem('cvContent');

    let completed = 0;
    if (cvUrl) completed += 15;
    if (cvContent) completed += 15;

    // Other sections would add to completeness
    this.completeness = Math.min(100, completed + 70); // Base 70 for template data
  }
}
