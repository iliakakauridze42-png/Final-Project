import { Component, OnInit } from '@angular/core';
import { SelectionService } from '../shared/selection.service';

import { Hotel } from '../shared/hotel.model';
import { HttpService } from '../shared/http.sevice';

@Component({
  selector: 'app-hotels',
  templateUrl: './hotels.component.html',
  styleUrls: ['./hotels.component.css']
})
export class HotelsComponent implements OnInit {
  public hotelData: Hotel[] = [];
  public filteredHotelData: Hotel[] = [];
  public categories: string[] = [];
  public selectedCategory: string = '';

  constructor(private httpService: HttpService, private selectionService: SelectionService) {}

  ngOnInit(): void {
    this.httpService.getAllHotels().subscribe((data: Hotel[]) => {
      this.hotelData = data;
      this.filteredHotelData = data;
      this.categories = [...new Set(data.map(item => item.category))];
    });
  }

  selectHotel(hotel: Hotel) {
    this.selectionService.addHotel(hotel);
  }

  isSelected(hotel: Hotel): boolean {
    return this.selectionService.selectedHotels.includes(hotel);
  }

  filterData() {
    if (this.selectedCategory) {
      this.filteredHotelData = this.hotelData.filter(item => item.category === this.selectedCategory);
    } else {
      this.filteredHotelData = this.hotelData;
    }
  }
}
