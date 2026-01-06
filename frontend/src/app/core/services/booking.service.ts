import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Booking {
  _id: string;
  customerId: any;
  painterId: any;
  serviceType: string;
  areaSize: number;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  preferredDate: string;
  description: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  estimatedCost?: number;
  messages: Array<{
    sender: any;
    message: string;
    timestamp: string;
  }>;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  constructor(private http: HttpClient) {}

  createBooking(bookingData: any): Observable<{ success: boolean; booking: Booking }> {
    return this.http.post<{ success: boolean; booking: Booking }>(`${environment.apiUrl}/bookings`, bookingData);
  }

  getBookings(status?: string): Observable<{ success: boolean; bookings: Booking[] }> {
    const url = status ? `${environment.apiUrl}/bookings?status=${status}` : `${environment.apiUrl}/bookings`;
    return this.http.get<{ success: boolean; bookings: Booking[] }>(url);
  }

  updateBookingStatus(id: string, data: any): Observable<{ success: boolean; booking: Booking }> {
    return this.http.put<{ success: boolean; booking: Booking }>(`${environment.apiUrl}/bookings/${id}/status`, data);
  }

  addMessage(id: string, message: string): Observable<{ success: boolean; booking: Booking }> {
    return this.http.post<{ success: boolean; booking: Booking }>(`${environment.apiUrl}/bookings/${id}/messages`, { message });
  }
}