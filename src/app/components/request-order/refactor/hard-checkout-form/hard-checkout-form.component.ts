import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
// import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
// import { MatDatepickerModule } from '@angular/material/datepicker';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatNativeDateModule } from '@angular/material/core';
// import { MatInputModule } from '@angular/material/input';
// import moment from 'moment';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { MapComponent } from '../../../../shared/map/map.component';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../../services/auth.service';
import { TimeDateCalenderComponent } from '../time-date-calender/time-date-calender.component';
import { ProfileService } from '../../../../services/profile.service';
import { ToastrService } from 'ngx-toastr';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CountryISO, NgxIntlTelInputModule } from 'ngx-intl-tel-input';

@Component({
  selector: 'hard-checkout-form',
  standalone: true,
  imports: [CommonModule,TranslateModule, FormsModule ,ReactiveFormsModule ,CarouselModule ,NgSelectModule ,MatSlideToggleModule ,NgxIntlTelInputModule, MatInputModule ,MatFormFieldModule],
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
  addresses:any=[]
  @Output()hard = new EventEmitter<any>();
  // public minDate :any ; 
  // public maxDate:any;
  user:any;
  CountryISO = CountryISO;
  constructor(private profile_service:ProfileService,private refactor_service:RefactorCheckoutService , private auth:AuthService ,private toastr:ToastrService ,private formBuilder:FormBuilder ,public modalService: BsModalService ) {
    this.auth.currentUser.subscribe((currentUserSubject:any) => {
      this.user = currentUserSubject ; 
      //console.log("userrrr",this.user)
    })

    this.form = this.formBuilder.group({
      // payment_method:['Credit Card'],
      // promocode:[null], 
      order_type:[null, Validators.required ], //'self_order'
      receiver_name:[null, Validators.required ],
      receiver_phone:[null,Validators.required ], //[Validators.pattern("^(5)([0-9]){8,10}$") ]
      intl_phone:[null,Validators.required],
      card_to:[null], 
      card_from:[null], //name
      card_message :[null, Validators.required], 
      receiver_address:[null], //from map required incase of self_order 
      lat_lng:[null],
      receiver_address_details:[null], //, Validators.required 
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      is_identity_secret:[0],
      city_id:[null , Validators.required],
      save_address:[null]
    })
    
    this.refactor_service.getFormValidation().subscribe((res:any)=>{  
      if(res==false) {
        this.submitted=true;
      } 
    })
 
    const home_adresses =JSON.parse(localStorage.getItem('selected_countries')|| '{}')
    if(Object.keys(home_adresses).length!=0) {
      //console.log("selected_countries",home_adresses)
      this.form.patchValue({
        receiver_address:home_adresses?.name || null  ,
        lat_lng:home_adresses?.lat +','+home_adresses?.lng || null  ,
        city_id:home_adresses?.city_id
      })
    }

    const hard=JSON.parse(localStorage.getItem('checkout_hard_form')||'{}')
    if(Object.keys(hard).length!=0) {
      this.form.patchValue({
        order_type:hard?.order_type || null  ,
        receiver_name:hard?.receiver_name || null  ,
        intl_phone:hard?.receiver_phone || null  ,
        receiver_phone:hard?.receiver_phone || null  ,
        card_to:hard?.card_to || null  , 
        card_from:hard?.card_from || null  ,
        card_message :hard?.card_message || null  ,
        receiver_address:hard?.receiver_address || null  ,
        lat_lng:hard?.lat_lng || null  ,
        receiver_address_details:hard?.receiver_address_details || null  ,
        delivery_time:hard?.delivery_time || null  ,
        delivery_date:hard?.delivery_date || null  ,
        is_identity_secret:hard?.is_identity_secret || null  ,
      })
      this.selected_date_time=hard?.delivery_date +' , '+ hard?.delivery_time;
      if(hard?.receiver_address==null && hard?.order_type=="receiver_order") { 
        this.showMap=true;
      }
    //  this.hard.emit({form:hard,status:true})
    }

    // const expected_processing_time = sessionStorage.getItem('expected_processing_time') 
    // if(expected_processing_time) {
    //   this.minDate = moment().toDate();
    //   this.maxDate=this.getDateAfterDays(expected_processing_time)
    // }
    this.allAddresses();
  }
   
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      this.hard.emit({form:this.form.value,status:this.form.valid})
     // console.log('hard Form value changed:',{form:this.form.value,status:this.form.valid});
    });
  }

  // getDateAfterDays(daysString: string): any {
  //   // Extract the number of days from the string (assuming format "2 days")
  //   const days = parseInt(daysString.split(' ')[0], 10);

  //   // Get the date after the extracted number of days
  //   const futureDate = moment().add(days, 'days');
  //   futureDate.format('YYYY-MM-DD'); // Example: "2025-02-20"
    
  //   // Format the date as needed
  //   return   moment(futureDate, "YYYY-MM-DD").toDate();
  // }

  // // dateRangeFilter = (date: Date | null): boolean => {
  // //   if (!date) return false;  
  // //   this.maxDate=this.getDateAfterDays('2 days')
  // //   return date >= this.minDate && date <= this.maxDate;
  // // };

  // // dateRangeFilter = (d: Date | null): boolean => {
  // //   if (!d) return false; // Ensure d is not null

  // //   const date = new Date(d);
  // //   this.maxDate=this.getDateAfterDays('2 days')
  // //   // Disable dates within the range (10 Feb - 20 Feb 2024)
  // //   if (date >= this.minDate && date <= this.maxDate) {
  // //     return false;
  // //   }

  // //   return true; // Enable dates before and after the range
  // // };
  // dateRangeFilter = (date: Date | null): boolean => {
  //   if (!date) return false; // التأكد أن التاريخ موجود

  //   const time = date.getTime();
  //   // this.maxDate=this.getDateAfterDays('2 days')
  
  //   const disabledStartTime = new Date(this.minDate).setHours(0, 0, 0, 0);
  //   const disabledEndTime = new Date(this.maxDate).setHours(23, 59, 59, 999);

  //   // السماح فقط إذا كان التاريخ بعد `minDate` وليس داخل النطاق المعطل
  //   return time >= this.minDate && !(time >= disabledStartTime && time <= disabledEndTime);
  // };

  openMapModel() {
    const initialState :any= {
      data:{location:this.form.value.receiver_address, latlong:this.form.value.lat_lng}
    };
    this.modalRef = this.modalService.show(MapComponent, {initialState,class:'modal-lg modal-dialog-centered'}); //,backdrop:'static' ,keyboard:false
    this.modalRef.content.event.subscribe((address:any) => {
      if(address!=null){
        this.form.patchValue({
          receiver_address:address?.location,
          lat_lng:address?.lat+','+address?.long
        })
      }
    });
  }
 
  changeOrderType(event:any){
    if (event=='self_order') {
      this.showMap=false ;
      this.f['receiver_address'].setValidators([Validators.required]);
      this.f['receiver_address'].updateValueAndValidity();

      this.f['lat_lng'].setValidators([Validators.required]);
      this.f['lat_lng'].updateValueAndValidity();

      // this.f['card_message'].setValidators([]);
      // this.f['card_message'].updateValueAndValidity();

      this.f['receiver_name'].setValidators([]);
      this.f['receiver_name'].updateValueAndValidity();

      // this.form.patchValue({
      //   receiver_name:this.user?.client?.name || null,
      //   receiver_phone: this.user?.client?.phone || null
      // })

    // const home_adresses =JSON.parse(localStorage.getItem('selected_countries')|| '{}')
    // if(Object.keys(home_adresses).length!=0) {
    //   console.log("selected_countries",home_adresses)
    //    this.form.patchValue({
    //      receiver_address:home_adresses?.name || null  ,
    //      lat_lng:home_adresses?.lat +','+home_adresses?.lng || null  ,
    //    })
    // }
    }
    else {
      // this.f['card_message'].setValidators([Validators.required]);
      // this.f['card_message'].updateValueAndValidity();

      // this.f['receiver_name'].setValidators([Validators.required]);
      // this.f['receiver_name'].updateValueAndValidity();

      // this.form.patchValue({ 
      //   receiver_name:null,
      //   receiver_phone:null 
      // })
    }
    
  }

  changeRecipientStatus(event:any) {
    this.showMap=!this.showMap ;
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

  selected_date_time:any =''
  openCalenderModel(){
 
    this.modalRef = this.modalService.show(TimeDateCalenderComponent,
      { 
        class:'modal-md modal-dialog-centered' , 
        initialState: { data:'hard'}
      
      })  //,backdrop:'static' ,keyboard:false
      this.modalRef.content.dateEvent.subscribe((date:any) => {
      //console.log("date",date)
      if(date && Object.keys(date).length!=0){
        this.form.patchValue({
          delivery_time: date?.time,
          delivery_date: date?.date
        })
        this.selected_date_time=date?.date +' , '+ date?.time
        // this.hard.emit({form:this.form.value,status:this.form.valid})
      }
    });
  } 
  allAddresses() {
    this.profile_service.showAddresses().subscribe((res:any)=>{
      this.addresses=res['data'];
    })
  }
  getPhoneNumber() {
    this.form.patchValue({
      receiver_phone:this.form.value.intl_phone?.internationalNumber.replace(/^[+0]/, '').replace(/\s+/g, ' ').replace(/^(\d+)\s+(.+)$/, (_:any, code:any, rest:any) => {
        return code + ' ' + rest.replace(/\s+/g, '');  
      }),
    }) 
  }
    
  addess_id:any=0
  selectAddress(address:any) {
    this.addess_id =address?.id
    console.log("add",address)
    this.form.patchValue({
      receiver_name:address?.recipient_name   ,
      receiver_phone:address?.recipient_phone  ,
      intl_phone:address?.recipient_phone  ,
      lat_lng:address?.lat +','+ address?.lng   ,
      receiver_address:address?.recipient_address || null  ,
      receiver_address_details :address?.recipient_landmark || null ,
    })
  }

  get f():any {return this.form.controls}
  @ViewChild('checkbox',{static:false}) checkbox!:ElementRef;
  saveAddress(event:any) {
    //.log("event",event.target.checked)
    if(event.target.checked == true) {
     // console.log(this.form.value) 
     this.form.patchValue({
      save_address:true
     })
    }else {
      this.form.patchValue({
        save_address:null
      })
    }
 
    // const form:any = {
    //   recipient_name:this.form.value.receiver_name,
    //   recipient_phone:(this.form.value.receiver_phone)?.replace(/\s+/g, '').replace(/^0/, ''),
    //   recipient_landmark:this.form.value.receiver_address_details,
    //   recipient_address:this.form.value.receiver_address,
    //   lat:this.form.value.lat_lng?.split(',')[0],
    //   lng:this.form.value.lat_lng?.split(',')[1],
    //   city_id:null
    // }
    // if(Object.keys(JSON.parse(localStorage.getItem('selected_countries') || '{}')).length!=0){ 
    //   const selected_address =JSON.parse(localStorage.getItem('selected_countries')|| '{}');
    //   form.city_id=selected_address?.city_id
    // }
    // const errors:any = []
    // Object.entries(form).forEach((obj:any)=>{
    //   if(!obj[1] && obj[0]!='recipient_landmark'){
    //     errors.push(obj[0])
    //   }
    // })
  
    // if(errors.length!=0) {
    //   this.checkbox.nativeElement.checked=false
    //   this.toastr.error(`To save address you have to enter ${errors}` ,'error')
    // }
    // else{
    //   this.profile_service.addAddress(form).subscribe((res:any)=>{
    //    // console.log("RES",res)
    //     this.toastr.success(res?.message ,'success')
    //   })
    // }
  }
}

