import { Component , OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
// import { ViewportScroller } from '@angular/common';
// import { animate, state, style, transition, trigger } from '@angular/animations';
import { CartComponent } from '../../components/cart/cart.component';

// import {
//   BrowserAnimationsModule,
//   provideAnimations,
// } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { NotificationComponent } from '../../components/notification/notification.component';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule,NavbarComponent ,TopbarFilterComponent ,CartComponent ,NotificationComponent ,CommonModule],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss',
  // animations: [
  //   trigger('slideInOut', [
  //     state('in', style({
  //       transform: 'translate3d(0,0,0)'
  //     })),
  //     state('out', style({
  //       transform: 'translate3d(100%, 0, 0)'
  //     })),
  //     transition('in => out', animate('400ms ease-in-out')),
  //     transition('out => in', animate('400ms ease-in-out'))
  //   ]),
  // ]
})

 
export class AppLayoutComponent implements OnInit{
  menuState:any = 'out';
  cartHide:boolean=false ;
  bellHide:boolean=false ;
  constructor( private router:Router) {
  }

  ngOnInit(): void {
  }
  
  cartMenuToggle(event:any){
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.cartHide=true;
    }else {
      this.cartHide=false;
      document.body.style.overflowY = 'auto';
    }
  }

  bellMenuToggle(event:any){
    if(event) {
      this.bellHide=true;
      document.body.style.overflowY = 'hidden';
    }else {
      this.bellHide=false;
      document.body.style.overflowY = 'auto';
    }
  } 

 
}

