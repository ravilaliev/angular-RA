import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Tour, TravelService } from './travel.service';

@Component({
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html'
})
export class Details {
  tour?: Tour;

  constructor(route: ActivatedRoute, travel: TravelService) {
    this.tour = travel.getTour(Number(route.snapshot.paramMap.get('id')));
  }
}
