import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html'
})
export class BookingFormComponent {
  bookingForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private router: Router
  ) {
    this.bookingForm = this.fb.group({
      serviceType: ['', Validators.required],
      areaSize: ['', [Validators.required, Validators.min(1)]],
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      preferredDate: ['', Validators.required],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      this.loading = true;
      this.error = '';

      const formData = this.bookingForm.value;
      const bookingData = {
        serviceType: formData.serviceType,
        areaSize: formData.areaSize,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode
        },
        preferredDate: formData.preferredDate,
        description: formData.description
      };

      this.bookingService.createBooking(bookingData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          this.loading = false;
          this.error = error.error?.message || 'Failed to create booking';
        }
      });
    }
  }
}