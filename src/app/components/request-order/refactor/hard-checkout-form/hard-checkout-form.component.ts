import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
// import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { MapComponent } from '../../../../shared/map/map.component';
import { CartService } from '../../../../services/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
 
@Component({
  selector: 'hard-checkout-form',
  standalone: true,
  imports: [CommonModule, FormsModule ,ReactiveFormsModule ,CarouselModule ,NgSelectModule ,MatDatepickerModule , MatFormFieldModule ,MatNativeDateModule ,MatInputModule ,MatSlideToggleModule],
  templateUrl: './hard-checkout-form.component.html',
  styleUrl: './hard-checkout-form.component.scss'
})
export class HardCheckoutFormComponent implements OnInit {
  form!:FormGroup ;
  submitted:boolean=false;
  showMap:boolean=false;
  order_types:any=['self_order','receiver_order'];
  show_time_range:boolean=false ; 
  public modalRef?: BsModalRef;
  @Output()hard = new EventEmitter<any>();
  constructor(private route:ActivatedRoute,private router:Router,private formBuilder:FormBuilder ,private cart:CartService ,public modalService: BsModalService ) {
    
    this.form = this.formBuilder.group({
      // payment_method:['Credit Card'],
      // promocode:[null], 
      order_type:[null, Validators.required ],
      receiver_name:[null, Validators.required ],
      receiver_phone:[null,[Validators.required , Validators.pattern("^(5)([0-9]){8,10}$") ]],
      card_to:[null], 
      card_from:[null], //name
      card_message :[null, Validators.required], 
      receiver_address:[null], //from map required incase of self_order 
      lat_lng:[null],
      receiver_address_details:[null], //, Validators.required 
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      is_identity_secret:[0],
    })
 
    // let hard=JSON.parse(localStorage.getItem('checkout_hard_form')||'{}')
    // if(Object.keys(hard).length!=0) {
    //   this.form.patchValue({
    //     // payment_method:'Credit Card' ,
    //     // promocode:hard?.promocode || null ,
    //     order_type:hard?.order_type || null  ,
    //     receiver_name:hard?.receiver_name || null  ,
    //     receiver_phone:hard?.receiver_phone || null  ,
    //     card_to:hard?.card_to || null  , 
    //     card_from:hard?.card_from || null  ,
    //     card_message :hard?.card_message || null  ,
    //     receiver_address:hard?.receiver_address || null  ,
    //     lat_lng:hard?.lat_lng || null  ,
    //     receiver_address_details:hard?.receiver_address_details || null  ,
    //     delivery_time:hard?.delivery_time || null  ,
    //     delivery_date:hard?.delivery_date || null  ,
    //     is_identity_secret:hard?.is_identity_secret || null  ,
    //   })
    // }
  }
   
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      if(this.form.valid)
      this.hard.emit(this.form.value)
      // console.log('hard Form value changed:', this.form.value);
    });
  }

  
  openMapModel() {
    this.modalRef = this.modalService.show(MapComponent, {class:'modal-lg modal-dialog-centered'}); //,backdrop:'static' ,keyboard:false
    this.modalRef.content.event.subscribe((address:any) => {
      this.form.patchValue({
        receiver_address:address?.location,
        lat_lng:address?.lat+','+address?.long
      })
     });
  }
 
  changeOrderType(event:any){
    if (event=='self_order') {
      this.showMap=false ;
      this.f['receiver_address'].setValidators([Validators.required]);
      this.f['receiver_address'].updateValueAndValidity();

      this.f['lat_lng'].setValidators([Validators.required]);
      this.f['lat_lng'].updateValueAndValidity();
    }
  }

  changeRecipientStatus(event:any) {
    //console.log("event",  this.form.value?.hard_cart?.order_type)
    if(((this.form.value?.order_type == 'receiver_order') && (this.showMap == false))) {  
      this.f['receiver_address'].setValidators([Validators.required]);
      this.f['receiver_address'].updateValueAndValidity();

      this.f['lat_lng'].setValidators([Validators.required]);
      this.f['lat_lng'].updateValueAndValidity();
 
    
    } else {
      this.f['receiver_address'].clearValidators();
      this.f['receiver_address'].updateValueAndValidity();

      this.f['lat_lng'].clearValidators(); 
      this.f['lat_lng'].updateValueAndValidity();
    }
  }
 
  identityChange(event:any){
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
  }
 
  changeDeliveryDate(event:any){
   
  }

  get f():any {return this.form.controls}
  
}

