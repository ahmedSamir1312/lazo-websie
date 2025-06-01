import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';
import moment from 'moment';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { TimeDateCalenderComponent } from '../time-date-calender/time-date-calender.component';
import { CountryISO, NgxIntlTelInputModule } from 'ngx-intl-tel-input';
@Component({
  selector: 'soft-checkout-form',
  standalone: true,
  imports: [CommonModule,TranslateModule, FormsModule ,ReactiveFormsModule,MatDatepickerModule,NgxIntlTelInputModule,  MatNativeDateModule , MatInputModule ,MatFormFieldModule],
  templateUrl: './soft-checkout-form.component.html',
  styleUrl: './soft-checkout-form.component.scss'
})
export class SoftCheckoutFormComponent implements OnInit {
  form!:FormGroup ;
  show_time_range:boolean=false ;
  @Output()soft = new EventEmitter<any>();
  submitted:boolean=false;
  public today:any;
  public currentTimePeriod:any=  moment()
  public startTime=moment("09:00 AM", "hh:mm A");
  public endTime=moment("03:00 PM", "hh:mm A");
  am_time:boolean=false;
  pm_time:boolean=false;
  CountryISO = CountryISO;
  constructor(private formBuilder:FormBuilder ,private refactor_service:RefactorCheckoutService ,public modalService: BsModalService) {
    this.form = this.formBuilder.group({
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      receiver_name:[null, Validators.required ],
      intl_phone:[null,Validators.required],
      receiver_phone_number:[null,Validators.required ], //[Validators.pattern("^(5)([0-9]){8,10}$") ]
      card_to:[null], 
      card_from:[null],  
      card_message :[null], 
    })
 
    let soft=JSON.parse(localStorage.getItem('checkout_soft_form')||'{}')
    if(Object.keys(soft).length!=0) {
      this.form.patchValue({
        delivery_time: soft?.delivery_time || null ,
        delivery_date:soft?.delivery_date || null ,
        receiver_name:soft?.receiver_name || null ,
        intl_phone:soft?.receiver_phone_number || null ,
        receiver_phone_number:soft?.receiver_phone_number || null ,
        card_to:soft?.card_to || null , 
        card_from:soft?.card_from || null ,  
        card_message :soft?.card_message || null ,
      })
    }

    this.refactor_service.getFormValidation().subscribe((res:any)=>{
      if(res==false) {
        this.submitted=true;
      } 
    })
 
    // this.today = moment().toDate();
    // this.dateRangeFilter(this.today)
  
 
    // this.currentTimePeriod =  moment() 
     
  }
 
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      // if(this.form.valid) {}
      this.soft.emit({form:this.form.value,status:this.form.valid})
      // console.log('soft Form value changed:', this.form.value);
    });
  }
  
  getPhoneNumber() {
    this.form.patchValue({
      receiver_phone_number:this.form.value.intl_phone?.internationalNumber
    }) 
  }
   
  // dateRangeFilter = (d: Date | null): boolean => {
  //   // this.currentTimePeriod =  moment() 
  //   if(this.currentTimePeriod.isBetween(moment("15:00 PM", "hh:mm A"), moment("24:00 AM", "hh:mm A"))){
  //     if (!d) return false;
  //     this.am_time=true
  //     this.pm_time=true
  //     return d > this.today; // Only allow future dates
     
  //   }else {
  //     if (!d) return false; // If no date is selected, return false
  //     const today = new Date(); // Get today's date
  //     today.setHours(0, 0, 0, 0); // Normalize to 00:00:00 to ignore time comparison
  //     return d >= today; 
  //   }
  // };

  // dateChange(event:any){
  //   // console.log("event",moment(event.value).format('YYYY-MM-DD') ,moment(this.today).format('YYYY-MM-DD'))
  //   if(moment(event.value).format('YYYY-MM-DD')==moment(this.today).format('YYYY-MM-DD')) {
  //     // this.currentTimePeriod =  moment() 
  //     // console.log("currentTimePeriod",this.currentTimePeriod)
  //     if (this.currentTimePeriod.isBetween(moment("09:00 AM", "hh:mm A"), moment("15:00 PM", "hh:mm A"))) {
  //       this.am_time=true;
  //       // console.log("first Current time is between start and end time.",this.am_time);
      
  //     } else if(this.currentTimePeriod.isBetween(moment("15:00 PM", "hh:mm A"), moment("24:00 AM", "hh:mm A"))){
  //       this.pm_time=true;
  //       // console.log("second Current time is between start and end time.",this.pm_time);
  //     } else {
  //       this.am_time=false;
  //       this.pm_time=false;
  //       // console.log("third Current time is between start and end time." );
  //     }
  //   } else {
  //     this.am_time=false;
  //     this.pm_time=false;
  //     // console.log("third Current time is between start and end time." );
  //   }
  // }
   
  // isTimeInRange(currentTime: string, startTime: string, endTime: string): boolean {
  //   const current = moment(currentTime, "hh:A");
  //   const start = moment(startTime, "hh:A");
  //   const end = moment(endTime, "hh:A");

  //   return current.isBetween(start, end, null, '[]');
  // }
  public modalRef?: BsModalRef;
  selected_date_time:any =''
  openCalenderModel(){
  // const initialState :any= {
  //     data:{location:this.form.value.receiver_address, latlong:this.form.value.lat_lng}
  //   };

  //initialState,
    this.modalRef = this.modalService.show(TimeDateCalenderComponent, { class:'modal-md modal-dialog-centered' , initialState: { data:'soft'}}); //,backdrop:'static' ,keyboard:false
    this.modalRef.content.dateEvent.subscribe((date:any) => {
     // console.log("date",date)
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
  get f():any {return this.form.controls}
}
