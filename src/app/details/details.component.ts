import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from '../shared/http.sevice';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {
  public hotelId:any;
  constructor(private route:ActivatedRoute,private http:HttpService ){
    this.route.params.subscribe(data => {
      this.hotelId = data;
      console.log(this.hotelId.id)
    });
    
    this.http.getHotelById(this.hotelId.id).subscribe((data: any) => console.log(data));
  }
  }


