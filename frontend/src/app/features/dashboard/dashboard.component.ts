import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';
import { BookingService, Booking } from '../../core/services/booking.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',


  styles: [`
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding: 1rem 0;
      border-bottom: 1px solid #eee;
    }
    .role-badge {
      background-color: #3498db;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      text-align: center;
    }
    .stat-card h3 {
      font-size: 2rem;
      color: #3498db;
      margin-bottom: 0.5rem;
    }
    .quick-actions {
      margin-bottom: 2rem;
    }
    .action-buttons {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }
    .booking-list {
      display: grid;
      gap: 1rem;
    }
    .booking-item {
      background: white;
      padding: 1rem;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .booking-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .status {
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      font-size: 0.75rem;
      font-weight: bold;
    }
    .status-pending { background-color: #f39c12; color: white; }
    .status-accepted { background-color: #3498db; color: white; }
    .status-in_progress { background-color: #9b59b6; color: white; }
    .status-completed { background-color: #27ae60; color: white; }
    .status-cancelled { background-color: #e74c3c; color: white; }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  recentBookings: Booking[] = [];
  customerStats = { totalBookings: 0, activeBookings: 0, completedBookings: 0 };
  painterStats = { totalBookings: 0, pendingBookings: 0, completedBookings: 0 };

  constructor(
    private authService: AuthService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.bookingService.getBookings().subscribe({
      next: (response) => {
        this.recentBookings = response.bookings.slice(0, 5);
        this.calculateStats(response.bookings);
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
      }
    });
  }

  private calculateStats(bookings: Booking[]): void {
    if (this.currentUser?.role === 'customer') {
      this.customerStats.totalBookings = bookings.length;
      this.customerStats.activeBookings = bookings.filter(b => 
        ['pending', 'accepted', 'in_progress'].includes(b.status)
      ).length;
      this.customerStats.completedBookings = bookings.filter(b => 
        b.status === 'completed'
      ).length;
    } else if (this.currentUser?.role === 'painter') {
      this.painterStats.totalBookings = bookings.length;
      this.painterStats.pendingBookings = bookings.filter(b => 
        b.status === 'pending'
      ).length;
      this.painterStats.completedBookings = bookings.filter(b => 
        b.status === 'completed'
      ).length;
    }
  }
}