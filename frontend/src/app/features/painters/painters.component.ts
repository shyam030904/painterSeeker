import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PainterService, PainterProfile } from '../../core/services/painter.service';
import { BookingService } from '../../core/services/booking.service';

@Component({
  selector: 'app-painters',
  templateUrl: './painters.component.html',


  styleUrls: ['./painters.component.css']
})
export class PaintersComponent implements OnInit {
  searchForm: FormGroup;
  painters: PainterProfile[] = [];

  constructor(
    private fb: FormBuilder,
    private painterService: PainterService,
    private bookingService: BookingService
  ) {
    this.searchForm = this.fb.group({
      serviceType: [''],
      location: ['']
    });
  }

  ngOnInit(): void {
    this.searchPainters();
  }

  searchPainters(): void {
    const filters = this.searchForm.value;
    this.painterService.searchPainters(filters).subscribe({
      next: (response) => this.painters = response.painters,
      error: (error) => console.error('Error searching painters:', error)
    });
  }

  bookPainter(painter: PainterProfile): void {
    // Navigate to booking form or open modal
    console.log('Booking painter:', painter.businessName);
  }
}