import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type Reason = 'installation' | 'warranty' | 'outOfWarranty';

@Component({
  selector: 'app-technician-visit-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './technician-visit-form.component.html',
  styleUrl: './technician-visit-form.component.css'
})
export class TechnicianVisitFormComponent {
  reasons: { value: Reason; label: string }[] = [
    { value: 'installation', label: 'התקנת מוצר חדש' },
    { value: 'warranty', label: 'תקלה בתקופת אחריות החברה' },
    { value: 'outOfWarranty', label: 'תקלה לאחר תקופת אחריות' },
  ];

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    visitDate: ['', Validators.required],
    customerName: ['', Validators.required],
    street: ['', Validators.required],
    city: ['', Validators.required],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    reason: ['' as Reason | '', Validators.required],
    invoiceNumber: [''],
    malfunctionDescription: ['']
  });

  constructor() {
    this.form.controls.reason.valueChanges.subscribe(() => this.applyConditionalValidators());
  }

  isInvoiceRequired(): boolean {
    return this.form.controls.reason.value === 'installation';
  }

  isDescriptionRequired(): boolean {
    const reason = this.form.controls.reason.value;
    return reason === 'warranty' || reason === 'outOfWarranty';
  }

  isInvalid(path: string): boolean {
    return !!this.form.get(path)?.invalid;
  }

  submit(): void {
    this.applyConditionalValidators();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // כאן יבוא שליחת ההזמנה לשרת
  }

  /** עדכון דרישות החובה של מספר חשבונית ותיאור התקלה לפי סיבת הזימון */
  private applyConditionalValidators(): void {
    const invoice = this.form.controls.invoiceNumber;
    const description = this.form.controls.malfunctionDescription;

    invoice.setValidators(this.isInvoiceRequired() ? Validators.required : null);
    description.setValidators(this.isDescriptionRequired() ? Validators.required : null);

    invoice.updateValueAndValidity({ emitEvent: false });
    description.updateValueAndValidity({ emitEvent: false });
  }
}
