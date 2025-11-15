import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportedAgentsComponent } from './supported-agents.component';

describe('SupportedAgentsComponent', () => {
  let component: SupportedAgentsComponent;
  let fixture: ComponentFixture<SupportedAgentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SupportedAgentsComponent]
    });
    fixture = TestBed.createComponent(SupportedAgentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
