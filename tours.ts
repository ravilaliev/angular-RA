import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TravelService } from './travel.service';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tours.html'
})
export class Tours {
  search = '';
  category = 'All';

  constructor(public travel: TravelService) {}

  get filteredTours() {
    return this.travel.tours.filter(tour =>
      (tour.name + ' ' + tour.area).toLowerCase().includes(this.search.toLowerCase()) &&
      (this.category === 'All' || tour.type === this.category)
    );
  }
}
