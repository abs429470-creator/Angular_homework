import { Component, computed, inject } from '@angular/core';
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
    address: this.formBuilder.group({
      street: ['', Validators.required],
      city: ['', Validators.required]
    }),
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    reason: ['' as Reason | '', Validators.required],
    invoiceNumber: [''],
    malfunctionDescription: ['']
  });

  /** הסיבה שנבחרה כ-signal, כדי שהחובה המותנית תתעדכן אוטומטית בתבנית */
  private selectedReason = computed(() => this.form.controls.reason.value);

  readonly isInvoiceRequired = computed(() => this.selectedReason() === 'installation');
  readonly isDescriptionRequired = computed(
    () => this.selectedReason() === 'warranty' || this.selectedReason() === 'outOfWarranty'
  );

  constructor() {
    this.form.controls.reason.valueChanges.subscribe(() => this.applyConditionalValidators());
  }

  /** שדה מסומן כשגוי רק אחרי שהמשתמש נגע בו או שינה אותו */
  isInvalid(path: string): boolean {
    const control = this.form.get(path);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  submit(): void {
    this.applyConditionalValidators();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    // כאן יבוא שליחת ההזמנה לשרת
    console.log('הזמנת ביקור טכנאי:', value);
    this.form.reset();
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
