import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvLink } from './cv-link';

describe('CvLink', () => {
  let component: CvLink;
  let fixture: ComponentFixture<CvLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvLink]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvLink);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
