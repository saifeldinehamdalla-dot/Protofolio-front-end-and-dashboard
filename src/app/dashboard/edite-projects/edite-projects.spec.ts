import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditeProjects } from './edite-projects';

describe('EditeProjects', () => {
  let component: EditeProjects;
  let fixture: ComponentFixture<EditeProjects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditeProjects]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditeProjects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
