import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormForMunicipalTaxDiscountComponent } from './form-for-municipal-tax-discount.component';

describe('FormForMunicipalTaxDiscountComponent', () => {
  let component: FormForMunicipalTaxDiscountComponent;
  let fixture: ComponentFixture<FormForMunicipalTaxDiscountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormForMunicipalTaxDiscountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormForMunicipalTaxDiscountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
