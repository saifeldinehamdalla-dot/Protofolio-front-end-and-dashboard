import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditeSkills } from './edite-skills';

describe('EditeSkills', () => {
  let component: EditeSkills;
  let fixture: ComponentFixture<EditeSkills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditeSkills]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditeSkills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
