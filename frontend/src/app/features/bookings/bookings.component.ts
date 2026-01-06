import { Component, OnInit } from '@angular/core';
import { BookingService, Booking } from '../../core/services/booking.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',


  styles: [
    `.bookings-list { display: grid; gap: 1rem; margin-top: 2rem; }`,
    `.booking-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }`,
    `.booking-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }`,
    `.status { padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.75rem; font-weight: bold; }`,
    `.status-pending { background-color: #f39c12; color: white; }`,
    `.status-accepted { background-color: #3498db; color: white; }`,
    `.status-completed { background-color: #27ae60; color: white; }`,
    `.booking-actions { margin-top: 1rem; display: flex; gap: 1rem; }`
  ]
})
export class BookingsComponent implements OnInit {
  bookings: Booking[] = [];
  currentUser = this.authService.getCurrentUser();

  constructor(
    private bookingService: BookingService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe({
      next: (response) => { this.bookings = response.bookings; },
      error: (error) => console.error('Error loading bookings:', error)
    });
  }

  updateStatus(id: string, status: string): void {
    this.bookingService.updateBookingStatus(id, { status }).subscribe({
      next: () => this.loadBookings(),
      error: (error) => console.error('Error updating status:', error)
    });
  }
}