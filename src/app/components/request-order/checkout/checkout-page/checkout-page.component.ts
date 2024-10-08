import { Component, EventEmitter, OnInit, Renderer2 } from '@angular/core';
 
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
 
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
 
 
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
 
import { ToastrService } from 'ngx-toastr';
import { MapComponent } from '../../../../shared/map/map.component';
import { PublicService } from '../../../../services/public.service';
import { OrdersService } from '../../../../services/orders.service';
import { CartService } from '../../../../services/cart.service';
import { CheckoutCartComponent } from '../checkout-cart/checkout-cart.component';
import { CheckoutStepsComponent } from '../checkout-steps/checkout-steps.component';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule ,ReactiveFormsModule,CheckoutCartComponent ,CheckoutStepsComponent ,MapComponent ,MatStepperModule ,CarouselModule ,NgSelectModule ,NgxMaterialTimepickerModule ,MatDatepickerModule , MatFormFieldModule ,MatNativeDateModule ,MatInputModule ,MatSlideToggleModule],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss'
})
export class CheckoutPageComponent implements OnInit {
  
  submitted:boolean=false;
  cardShow:boolean=false ;
  showMap:boolean=false;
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
    items:1,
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
  selected_gift:any;    
  selected_card:any;
  public modalRef?: BsModalRef;
  counter:number=0;
  constructor(private public_service:PublicService,private order_service:OrdersService,private formBuilder:FormBuilder ,private cart:CartService ,public modalService: BsModalService ,private toastr:ToastrService) {
    this.selected_gift=JSON.parse(sessionStorage.getItem('gift')|| '{}');
    this.selected_card=JSON.parse(sessionStorage.getItem('card')|| '{}');

    this.form = this.formBuilder.group({
      payment_method:['Credit Card'],
      gift_box_id:[null],   
      gift_card_id:[null], 
      order_type:[null, Validators.required ],
      receiver_name:[null, Validators.required ],
      receiver_phone:[null,[Validators.required , Validators.pattern("^(5)([0-9]){8,10}$") ]],
      receiver_address:[null], //from map required incase of self_order 
      receiver_address_details:[null, Validators.required ],
      card_to:[null], 
      card_from:[null], //name
      card_message :[null, Validators.required], 
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      is_identity_secret:[0, Validators.required],
      promocode:[null], 
    })


    this.giftBoxs();
    this.giftCards();
   
    this.cart.getRefreshGift().subscribe((res:any)=>{
     if(res.is_deleted==true) {
        Object.entries(res).forEach((item:any)=>{
          switch(item[0]){
            case 'gift' : {
              this.gifts.filter((gift:any) => {
                gift.selected=false
              });
              this.selected_gift = {}
              this.form.patchValue({
                gift_box_id:null
              })
              break ;
            };
            case 'card' : {
              this.cards.filter((card:any) => {
                card.selected=false
              });
              this.selected_card = {}
              this.form.patchValue({
                gift_card_id:null
              })
              break ;
             };
           }
        })
      }
    })
 
  }
  
  ngOnInit(): void {
    // this.renderer.listen(document.body,'click',(event:any) => {
    //    alert('eee') 
    // });
    
  }
  
  openMapModel() {
    this.modalRef = this.modalService.show(MapComponent, {class:'modal-lg modal-dialog-centered' ,backdrop:'static' ,keyboard:false});
    this.modalRef.content.event.subscribe((address:any) => {
      this.form.patchValue({
        receiver_address:address
      })
    });
 
  }

  giftBoxs() {
    this.public_service.allGiftBoxs().subscribe((res:any)=>{
      this.gifts=res['data']
      if((Object.keys(this.selected_gift)).length==0) { 
        this.gifts.forEach((gift:any) => {
          gift.selected=false
        });
      }
     else if((Object.keys(this.selected_gift)).length!=0) {
         
        this.form.patchValue({
          gift_box_id:this.selected_gift?.id || null
        })
  
        this.gifts.map((gift:any) => {
          if(this.selected_gift?.id==gift?.id) {
            gift.selected=true
          }else {
            gift.selected=false
          }
        });
      }
    })
  }

  giftCards() {
    this.cardShow=true;
    this.public_service.allGiftCards().subscribe((res:any)=>{
      this.cardShow=false;
      this.cards=res['data'];
      if((Object.keys(this.selected_card)).length==0) { 
        this.cards.forEach((card:any) => {
          card.selected=false
        });
      }
     else if((Object.keys(this.selected_card)).length!=0) {
        this.form.patchValue({
          gift_card_id:this.selected_card?.id || null
        })
        
        this.cards.map((card:any) => {
         if(this.selected_card.id==card?.id) {
            card.selected=true
          }else {
            card.selected=false
          }
        });
      } 
    },(err:any)=>{
      this.cardShow=false;
    })
  }
  
  changeOrderType(event:any){
    if (event=='self_order') {
      this.showMap=false ;
    }
  }

  changeRecipientStatus(event:any){
    if( ( (this.form.value.order_type == 'receiver_order') && (this.showMap == false)) || (this.form.value.order_type=='self_order') ) {
      this.form.controls['receiver_address'].setValidators([Validators.required]);
      this.form.controls['receiver_address'].updateValueAndValidity();
    } else {
      this.form.controls['receiver_address'].clearValidators();
      this.form.controls['receiver_address'].updateValueAndValidity();
    }
  }
 
  getGiftBox(event:any) {
    this.form.patchValue({
      gift_box_id: event.gifts?.id
    })

    this.gifts.map((gift:any) => {
      if(event.gifts?.id==gift?.id) {
        gift.selected=true
      }else {
        gift.selected=false
      }
    });

    this.selected_gift = event.gifts
    sessionStorage.setItem('gift',JSON.stringify(event.gifts))
    this.cart.setRefreshGift({is_deleted:false,gift:this.selected_gift ,card:this.selected_card})
  }

  getGiftCard(event:any) {
    this.form.patchValue({
      gift_card_id: event.cards?.id
    })
 
    this.cards.map((card:any) => {
      if(event.cards?.id==card?.id) {
        card.selected=true
      }else {
        card.selected=false
      }
    });
 
    this.selected_card=event.cards
    sessionStorage.setItem('card',JSON.stringify(event.cards))
    this.cart.setRefreshGift({is_deleted:false,gift:this.selected_gift ,card:this.selected_card})
  }
 
  identitiChange(event:any){
    if(event.checked==true) {
      this.form.patchValue({
        is_identity_secret:1
      })
    }
    else {
      this.form.patchValue({
        is_identity_secret:0
      })
    }
    // console.log("identitiChange",event.checked)
  }
 
  changeDeliveryDate(event:any){
   
  
  }
  get f():any {return this.form.controls}
 
  slideStepper(event:any,stepper:MatStepper) {
    stepper.next();
    // if(event!=true) {
      this.form.patchValue({
        promocode:event!=true ? event :null,
        // delivery_date:moment(event.value).format('DD MMM YYYY')
      })
    // }
   // console.log("valuevaluevalue", this.form.value)
    if(stepper.selectedIndex==1){
     this.counter++
      if(this.counter>=2) {
        this.submitted=true;
        console.log("invalid", this.form.invalid)
        if(this.form.invalid){return;}
        this.order_service.makeOrder(this.form.value).subscribe((res:any)=>{
          sessionStorage.removeItem('gift')
          sessionStorage.removeItem('card')
          sessionStorage.removeItem('promo_code')
          // console.log("Order Made Successfuly")
          this.toastr.success(res?.message,'Success')
        },(err:any)=>{
          this.toastr.error(err.error.errors[0],'Error')
        })
       
      }
    } 
   
  }
}
