import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditeAbout } from './edite-about';

describe('EditeAbout', () => {
  let component: EditeAbout;
  let fixture: ComponentFixture<EditeAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditeAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditeAbout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
