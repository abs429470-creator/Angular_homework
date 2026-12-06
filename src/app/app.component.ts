import { AsyncPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { product } from './product.interface';
import { ProductDetilesComponent } from './product-detiles/product-detiles.component';
import { TechnicianVisitFormComponent } from './technician-visit-form/technician-visit-form.component';
import { TimerComponent } from './timer/timer.component';
import { FormForMunicipalTaxDiscountComponent } from './form-for-municipal-tax-discount/form-for-municipal-tax-discount.component';
import { AnnualFinancialSummaryComponent } from './annual-financial-summary/annual-financial-summary.component';
import { CustomerListComponent } from './customer-list/customer-list.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgFor, AsyncPipe, ProductDetilesComponent, TechnicianVisitFormComponent, TimerComponent, FormForMunicipalTaxDiscountComponent, AnnualFinancialSummaryComponent, CustomerListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // title = 'lesson_3';

  // product_list: product[] = [
  //   { productName: 'Product 1', factory: 'Factory 1', description: 'Description 1', price: 10, Discount_percentages: 4.5 },
  //   { productName: 'Product 2', factory: 'Factory 2', description: 'Description 2', price: 20, Discount_percentages: 4.0 },
  //   { productName: 'Product 3', factory: 'Factory 3', description: 'Description 3', price: 30, Discount_percentages: 3.5 },
  //   { productName: 'Product 4', factory: 'Factory 4', description: 'Description 4', price: 40, Discount_percentages: 5.0 },
  // ];
  // time: number = 0;
  // countTimeLast(value: number): void {
  //   this.time = value;
  // }

  userRole: 'manager' | 'secretary' = 'manager';
  userRolePromise = this.getUserRole();

  getUserRole(): Promise<'manager' | 'secretary'> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.userRole);
      }, 1000);
    });
  }

  toggleUserRole(): void {
    this.userRole = this.userRole === 'manager' ? 'secretary' : 'manager';
    this.userRolePromise = Promise.resolve(this.userRole);
  }
}
