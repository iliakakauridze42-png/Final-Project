import { Component } from '@angular/core';
import { SelectionService } from '../shared/selection.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent {
  constructor(public selectionService: SelectionService) {}

  deleteHotel(hotel: any) {
    this.selectionService.removeHotel(hotel);
  }
}
