import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CliennavComponent } from './cliennav.component';

describe('CliennavComponent', () => {
  let component: CliennavComponent;
  let fixture: ComponentFixture<CliennavComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CliennavComponent]
    });
    fixture = TestBed.createComponent(CliennavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
