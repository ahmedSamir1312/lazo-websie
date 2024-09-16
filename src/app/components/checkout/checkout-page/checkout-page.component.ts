import { Component, OnInit } from '@angular/core';
import { CheckoutCartComponent } from '../checkout-cart/checkout-cart.component';
import { CheckoutStepsComponent } from '../checkout-steps/checkout-steps.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import { PublicService } from '../../../services/public.service';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule,CheckoutCartComponent ,CheckoutStepsComponent ,MatStepperModule ,CarouselModule],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss'
})
export class CheckoutPageComponent implements OnInit {

  giftOptions: OwlOptions = {
    loop: true,
    center:false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    margin:12,
    navSpeed: 700,
    navText: ['<img src="https://d1ycj7j4cqq4r8.cloudfront.net/20bd4ea61b53e89f4d8c6531d59f19ab.svg" />','<img src="https://d1ycj7j4cqq4r8.cloudfront.net/bbb447994b253bea1bb81b002e3413b2.svg" />'],
    dots: false,
    autoHeight: true,
    autoWidth: true,
    nav: true ,
    responsive: {
      0: {
        items: 2
      },
      400: {
        items: 2
      },
      550: {
        items: 3
      },
      740: {
        items: 4
      },
      940: {
        items: 4
      },
      1200: {  
        items: 6 
      },
    } 
  }

  gifts:any=[];
  cards:any=[];
  constructor(private public_service:PublicService) {}
  
  ngOnInit(): void {
    this.giftBoxs();
    this.giftCards();
  }
  
  giftBoxs() {
    this.public_service.allGiftBoxs().subscribe((res:any)=>{
      this.gifts=res['data']
    })
  }

  giftCards() {
    this.public_service.allGiftCards().subscribe((res:any)=>{
      this.cards=res['data']
    })
  }
 
 
}
