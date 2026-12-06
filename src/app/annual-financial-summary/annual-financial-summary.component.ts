import { Component } from '@angular/core';
import { CUSTOMER_RECORDS, CustomerListComponent } from '../customer-list/customer-list.component';

@Component({
  selector: 'app-annual-financial-summary',
  standalone: true,
  imports: [CustomerListComponent],
  templateUrl: './annual-financial-summary.component.html',
  styleUrl: './annual-financial-summary.component.css'
})
export class AnnualFinancialSummaryComponent {
  revenues: number = 45564164;
  expenses: number = 3200000;
  advertisements: number = 100000;
  salaries: number = 2000000;
  customerCount: number = CUSTOMER_RECORDS.length;
  sales: number = CUSTOMER_RECORDS.reduce((total, customer) => total + customer.sum, 0);
  totalExpenses: number = this.expenses + this.advertisements + this.salaries;
  sum: number = this.revenues - this.expenses - this.advertisements - this.salaries;
}
