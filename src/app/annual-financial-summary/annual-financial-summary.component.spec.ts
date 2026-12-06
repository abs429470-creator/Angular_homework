import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnualFinancialSummaryComponent } from './annual-financial-summary.component';

describe('AnnualFinancialSummaryComponent', () => {
  let component: AnnualFinancialSummaryComponent;
  let fixture: ComponentFixture<AnnualFinancialSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnualFinancialSummaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnualFinancialSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display customer count and total sales', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('customers: 3');
    expect(content).toContain('sales: 110814');
  });
});
