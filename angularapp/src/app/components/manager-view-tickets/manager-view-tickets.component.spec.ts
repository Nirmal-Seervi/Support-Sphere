import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerViewTicketsComponent } from './manager-view-tickets.component';

describe('ManagerViewTicketsComponent', () => {
  let component: ManagerViewTicketsComponent;
  let fixture: ComponentFixture<ManagerViewTicketsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManagerViewTicketsComponent]
    });
    fixture = TestBed.createComponent(ManagerViewTicketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
