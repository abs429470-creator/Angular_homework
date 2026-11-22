import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicianVisitFormComponent } from './technician-visit-form.component';

describe('TechnicianVisitFormComponent', () => {
  let component: TechnicianVisitFormComponent;
  let fixture: ComponentFixture<TechnicianVisitFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicianVisitFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicianVisitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
