import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-cv-link',
  imports: [FormsModule, NgIf],
  templateUrl: './cv-link.html',
  styleUrl: './cv-link.css',
})
export class CvLink {
  cvUrl: string = '';
  cvContent: string = '';

  constructor() {
    // Load saved CV data from localStorage if available
    const savedCvUrl = localStorage.getItem('cvUrl');
    const savedCvContent = localStorage.getItem('cvContent');

    if (savedCvUrl) {
      this.cvUrl = savedCvUrl;
    }

    if (savedCvContent) {
      this.cvContent = savedCvContent;
    }
  }

  saveCvUrl() {
    if (this.cvUrl) {
      localStorage.setItem('cvUrl', this.cvUrl);
      alert('CV URL saved successfully!');
    } else {
      alert('Please enter a valid CV URL');
    }
  }

  saveCvContent() {
    if (this.cvContent) {
      localStorage.setItem('cvContent', this.cvContent);
      alert('CV Content saved successfully!');
    } else {
      alert('Please enter CV content');
    }
  }

  downloadCv() {
    if (this.cvUrl) {
      window.open(this.cvUrl, '_blank');
    }
  }
}
