import { Injectable } from '@angular/core';

export interface Tour {
  id: number;
  name: string;
  area: string;
  type: string;
  days: number;
  price: number;
  image: string;
  description: string;
}

export interface Reservation {
  tour: string;
  name: string;
  email: string;
  date: string;
  guests: number;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class TravelService {
  tours: Tour[] = [
    { id: 1, name: 'Kazbegi Escape', area: 'Stepantsminda', type: 'Mountains', days: 2, price: 180, image: 'kazbegi.jpg', description: 'Discover the dramatic Caucasus mountains, visit Gergeti Trinity Church and enjoy the fresh mountain air.' },
    { id: 2, name: 'Batumi by the Sea', area: 'Adjara', type: 'Coast', days: 3, price: 260, image: 'batumi.jpg', description: 'Explore the seaside boulevard, colorful architecture, botanical gardens and relaxed atmosphere of the Black Sea coast.' },
    { id: 3, name: 'Old Tbilisi Discovery', area: 'Tbilisi', type: 'City', days: 1, price: 95, image: 'tbilisi.webp', description: 'Walk along the winding streets of Old Tbilisi and discover historic architecture, local food and beautiful city views.' }
  ];

  bookings: Reservation[] = JSON.parse(localStorage.getItem('geotrail-bookings') || '[]');

  getTour(id: number) {
    return this.tours.find(tour => tour.id === id);
  }

  book(reservation: Reservation) {
    this.bookings.push(reservation);
    localStorage.setItem('geotrail-bookings', JSON.stringify(this.bookings));
  }
}
