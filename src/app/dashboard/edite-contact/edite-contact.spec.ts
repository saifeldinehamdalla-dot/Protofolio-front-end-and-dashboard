import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditeContact } from './edite-contact';

describe('EditeContact', () => {
  let component: EditeContact;
  let fixture: ComponentFixture<EditeContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditeContact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditeContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
