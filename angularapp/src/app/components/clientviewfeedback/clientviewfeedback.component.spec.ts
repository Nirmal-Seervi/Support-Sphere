import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientviewfeedbackComponent } from './clientviewfeedback.component';

describe('ClientviewfeedbackComponent', () => {
  let component: ClientviewfeedbackComponent;
  let fixture: ComponentFixture<ClientviewfeedbackComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ClientviewfeedbackComponent]
    });
    fixture = TestBed.createComponent(ClientviewfeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
