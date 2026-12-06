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

  it('updates conditional required fields when the reason changes', () => {
    const { reason, invoiceNumber, malfunctionDescription } = component.form.controls;

    reason.setValue('installation');
    expect(invoiceNumber.hasError('required')).toBeTrue();
    expect(malfunctionDescription.valid).toBeTrue();

    reason.setValue('warranty');
    expect(invoiceNumber.valid).toBeTrue();
    expect(malfunctionDescription.hasError('required')).toBeTrue();

    reason.setValue('outOfWarranty');
    expect(malfunctionDescription.hasError('required')).toBeTrue();
  });
});
