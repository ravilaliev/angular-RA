import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TravelService } from './travel.service';

@Component({
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html'
})
export class Home {
  constructor(public travel: TravelService) {}
}
