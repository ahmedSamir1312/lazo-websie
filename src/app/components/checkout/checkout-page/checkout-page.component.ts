import { Component, OnInit } from '@angular/core';
import { CheckoutCartComponent } from '../checkout-cart/checkout-cart.component';
import { CheckoutStepsComponent } from '../checkout-steps/checkout-steps.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { PublicService } from '../../../services/public.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import {NgxMaterialTimepickerModule} from 'ngx-material-timepicker';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
 
@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule ,ReactiveFormsModule,CheckoutCartComponent ,CheckoutStepsComponent ,MatStepperModule ,CarouselModule ,NgSelectModule ,NgxMaterialTimepickerModule ,MatDatepickerModule , MatFormFieldModule ,MatNativeDateModule ,MatInputModule ,MatSlideToggleModule],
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
  form!:FormGroup ;
  gifts:any=[];
  cards:any=[];
  order_types:any=['self_order','receiver_order'];
  show_time_range:boolean=false ;
  constructor(private public_service:PublicService, private formBuilder:FormBuilder) {
    this.form = this.formBuilder.group({
      gift_box_id:[null],   
      gift_card_id:[null], 
      order_type:[null, Validators.required ],
      receiver_name:[null, Validators.required ],
      receiver_phone:[null, Validators.required ],
      receiver_address:[null, Validators.required ], //from map required incase of self_order 
      receiver_address_details:[null, Validators.required ],
      card_to:[null], 
      card_message :[null, Validators.required], 
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      is_identity_secret:[null, Validators.required],
    })
  }
  
  ngOnInit(): void {
    this.giftBoxs();
    this.giftCards();
  }
  
  giftBoxs() {
    this.public_service.allGiftBoxs().subscribe((res:any)=>{
      this.gifts=res['data']
      this.gifts.forEach((gift:any) => {
        gift.selected=false
      });
    })
  }

  giftCards() {
    this.public_service.allGiftCards().subscribe((res:any)=>{
      this.cards=res['data'];
      this.cards.forEach((card:any) => {
        card.selected=false
      });
    })
  }

  slideStepper(stepper:MatStepper) {
    
    if(stepper.selectedIndex!=2) {
      stepper.next();
      console.log("stepper index", stepper.selectedIndex)
    }
    else {
      console.log("send request" ,this.form.value )
    }
     
  }
 
  getGiftBox(event:any) {
    this.form.patchValue({
      gift_box_id: event.gifts
    })

    this.gifts.map((gift:any) => {
      if(event.gifts==gift?.id) {
        gift.selected=true
      }else {
        gift.selected=false
      }
    });
  }

  getGiftCard(event:any) {
    this.form.patchValue({
      gift_card_id: event.cards
    })

    this.cards.map((card:any) => {
      if(event.cards==card?.id) {
        card.selected=true
      }else {
        card.selected=false
      }
    });
  }

  get f():any {return this.form.controls}
 
}
