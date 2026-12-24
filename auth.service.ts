import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  email = localStorage.getItem('geotrail-user') || '';

  login(email: string, password: string) {
    if (email === 'student@geotrail.ge' && password === 'travel123') {
      this.email = email;
      localStorage.setItem('geotrail-user', email);
      return true;
    }
    return false;
  }

  logout() {
    this.email = '';
    localStorage.removeItem('geotrail-user');
  }
}
