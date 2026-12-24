import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TravelService } from './travel.service';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './booking.html'
})
export class Booking {
  tourId = 1;
  name = '';
  email = '';
  date = '';
  guests = 1;
  success = false;
  today = new Date().toLocaleDateString('en-CA');

  constructor(public travel: TravelService, route: ActivatedRoute) {
    const id = Number(route.snapshot.queryParamMap.get('tour'));
    if (travel.getTour(id)) this.tourId = id;
  }

  get tour() {
    return this.travel.getTour(this.tourId);
  }

  get total() {
    return (this.tour?.price || 0) * this.guests;
  }

  submit() {
    if (!this.tour || !this.name.trim() || !this.email || !this.date || this.date < this.today || !Number.isInteger(this.guests) || this.guests < 1 || this.guests > 10) return;
    this.travel.book({ tour: this.tour.name, name: this.name, email: this.email, date: this.date, guests: this.guests, total: this.total });
    this.success = true;
  }
}
