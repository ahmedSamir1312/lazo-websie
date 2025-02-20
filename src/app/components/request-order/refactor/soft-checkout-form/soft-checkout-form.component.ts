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
@Component({
  selector: 'soft-checkout-form',
  standalone: true,
  imports: [CommonModule,TranslateModule, FormsModule ,ReactiveFormsModule,MatDatepickerModule, MatFormFieldModule ,MatNativeDateModule ,MatInputModule],
  templateUrl: './soft-checkout-form.component.html',
  styleUrl: './soft-checkout-form.component.scss'
})
export class SoftCheckoutFormComponent implements OnInit {
  form!:FormGroup ;
  show_time_range:boolean=false ;
  @Output()soft = new EventEmitter<any>();
  submitted:boolean=false;
  // minDate = moment().toDate();  
  // maxDate = moment("2025-02-25", "YYYY-MM-DD").toDate();  

  public minDate :any ; 
  public maxDate:any;

  constructor(private formBuilder:FormBuilder ,private refactor_service:RefactorCheckoutService) {
    this.form = this.formBuilder.group({
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      receiver_name:[null, Validators.required ],
      receiver_phone_number:[null,[Validators.required , Validators.pattern("^(5)([0-9]){8,10}$") ]],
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

    let expected_processing_time = sessionStorage.getItem('expected_processing_time') 
    if(expected_processing_time) {
      this.minDate = moment().toDate();
      this.maxDate=this.getDateAfterDays(expected_processing_time)
    }

  }
  
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      // if(this.form.valid) {}
      this.soft.emit({form:this.form.value,status:this.form.valid})
      // console.log('soft Form value changed:', this.form.value);
    });
  }

   getDateAfterDays(daysString: string): any {
     // Extract the number of days from the string (assuming format "2 days")
     const days = parseInt(daysString.split(' ')[0], 10);
     // Get the date after the extracted number of days
     const futureDate = moment().add(days, 'days');
     futureDate.format('YYYY-MM-DD'); // Example: "2025-02-20"
     // Format the date as needed
     return   moment(futureDate, "YYYY-MM-DD").toDate();
   }
  
   dateRangeFilter = (date: Date | null): boolean => {
     if (!date) return false; // التأكد أن التاريخ موجود
     const time = date.getTime();
     // this.maxDate=this.getDateAfterDays('2 days')
     const disabledStartTime = new Date(this.minDate).setHours(0, 0, 0, 0);
     const disabledEndTime = new Date(this.maxDate).setHours(23, 59, 59, 999);
     // السماح فقط إذا كان التاريخ بعد `minDate` وليس داخل النطاق المعطل
     return time >= this.minDate && !(time >= disabledStartTime && time <= disabledEndTime);
   };
 

  get f():any {return this.form.controls}
}
