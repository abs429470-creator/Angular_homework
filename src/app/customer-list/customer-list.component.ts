import { Component } from '@angular/core';

export const CUSTOMER_RECORDS = [
  { name: 'John Doe', email: 'john.doe@example.com', paid: true, sum: 25789 },
  { name: 'Jane Smith', email: 'jane.smith@example.com', paid: false, sum: 75000 },
  { name: 'Bob Johnson', email: 'bob.johnson@example.com', paid: true, sum: 10025 },
];

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent {
  customers = CUSTOMER_RECORDS;
}

