import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SelectionService {
  public selectedHotels: any[] = [];

  addHotel(hotel: any) {
    if (!this.selectedHotels.includes(hotel)) {
      this.selectedHotels.push(hotel);
    }
  }

  removeHotel(hotel: any) {
    const index = this.selectedHotels.indexOf(hotel);
    if (index !== -1) {
      this.selectedHotels.splice(index, 1);
    }
  }

  clearHotels() {
    this.selectedHotels = [];
  }
}
