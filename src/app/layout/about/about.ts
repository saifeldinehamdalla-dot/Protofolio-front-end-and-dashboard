import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutService } from '../../shared/services/about.service';
import type { About as AboutInfo } from '../../shared/services/about.service';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class About implements OnInit {
  constructor(public aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.fetchAll();
  }

  trackByAboutId(index: number, about: AboutInfo): string | undefined {
    return about._id;
  }
};
