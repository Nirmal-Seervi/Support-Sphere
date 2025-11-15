import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportAgentManagementComponent } from './support-agent-management.component';

describe('SupportAgentManagementComponent', () => {
  let component: SupportAgentManagementComponent;
  let fixture: ComponentFixture<SupportAgentManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SupportAgentManagementComponent]
    });
    fixture = TestBed.createComponent(SupportAgentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
