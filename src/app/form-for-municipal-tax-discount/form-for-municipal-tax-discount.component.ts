import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageDateForFormsService } from '../../LanguageDateForForms/language-date-for-forms.service';
@Component({
  selector: 'app-form-for-municipal-tax-discount',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-for-municipal-tax-discount.component.html',
  styleUrl: './form-for-municipal-tax-discount.component.css'
})
export class FormForMunicipalTaxDiscountComponent {
  private fb = inject(FormBuilder);
  service = inject(LanguageDateForFormsService);
  len:string = this.service.getLanguageEnglish() ? 'en' : 'he';

  lan(): string {
    return this.service.getLanguageEnglish() ? 'en' : 'he';
  }

  toggleLanguage(): void {
    this.service.setLanguageEnglish(!this.service.getLanguageEnglish());
  }

  deadlineDateValue(): string {
    const deadline = this.service.getLastDate();

    if (!deadline) {
      return '';
    }

    const year = deadline.getFullYear();
    const month = String(deadline.getMonth() + 1).padStart(2, '0');
    const day = String(deadline.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  setDeadlineDate(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    if (value) {
      const [year, month, day] = value.split('-').map(Number);
      this.service.setLastDate(new Date(year, month - 1, day));
    }
  }

  municipalTaxDiscountForm = this.fb.group({
    fullName: ['', Validators.required],
    address: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    numberOfchildren: [0, [Validators.required, Validators.min(0)]],
    averageIncomePerCapita: [0, [Validators.required, Validators.min(0)]],
    Notes: ['']
  });
  onSubmit() {
    if (this.municipalTaxDiscountForm.invalid) {
      this.municipalTaxDiscountForm.markAllAsTouched();
      return;
    }

    this.municipalTaxDiscountForm.reset({
      fullName: '',
      address: '',
      phone: '',
      numberOfchildren: 0,
      averageIncomePerCapita: 0,
      Notes: ''
    });

    const daysPast = this.service.howManyDaysPast(new Date());

    if (daysPast !== null) {
      alert(
        this.service.getLanguageEnglish()
          ? `We apologize, ${daysPast} days have already passed since the application submission period.`
          : `אנו מצטערים, עברו כבר ${daysPast} ימים מזמן הגשת הבקשות`
      );
      return;
    }
  }

}
