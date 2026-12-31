import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroupDirective,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';

@Component({
  selector: 'app-add-data',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  private fb = inject(FormBuilder);
  private backend = inject(Backend);
  public store = inject(Store);

  public minDate = new Date(1900, 0, 1);
  public maxDate = new Date();

  public signupForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    // Starts empty (null) and later holds a Date object from the datepicker.
    birthdate: [null as Date | null, [Validators.required]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    newsletter: [false],
    courseId: ['', [Validators.required]],
  });

  onSubmit(formDirective: FormGroupDirective) {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const formValue = this.signupForm.value;
    let birthdate = '';
    if (formValue.birthdate) {
      birthdate = this.formatDate(formValue.birthdate);
    }

    const registration = {
      name: formValue.name,
      birthdate: birthdate,
      email: formValue.email,
      newsletter: formValue.newsletter,
      courseId: formValue.courseId,
    };

    this.backend.addRegistration(registration);

    // Use resetForm() so Angular Material also clears the submitted validation state.
    formDirective.resetForm({ newsletter: false });
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    // Months are 0-based in JavaScript, and padStart ensures a two-digit format (YYYY-MM-DD).
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
