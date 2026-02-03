import { Component} from '@angular/core';




@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent {

 
  popupActive: boolean = false;

  togglePopup() {
    this.popupActive = !this.popupActive;
  }

  registerLink: boolean = false;

  toggleRegister() {
    this.registerLink = !this.registerLink;
     
}

    burgerBar: boolean = false;

    burgerBarActive(){
      this.burgerBar = !this.burgerBar
    }

    menuClose(){
      this.burgerBar = false
    }

  
    
 
}