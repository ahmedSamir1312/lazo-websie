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
  public today:any;
  public currentTimePeriod:any;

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
 
    this.today = moment().toDate();
    this.dateRangeFilter(this.today)
  
    this.currentTimePeriod =(this.getTimePeriod()).toLowerCase()
    console.log("currentTimePeriod",(this.currentTimePeriod).toLowerCase())
  }
  
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      // if(this.form.valid) {}
      this.soft.emit({form:this.form.value,status:this.form.valid})
      // console.log('soft Form value changed:', this.form.value);
    });
  }
 
  dateRangeFilter = (d: Date | null): boolean => {
    if (!d) return false;
    return d > this.today; // Only allow future dates
  };

  getTimePeriod(): string {
    return moment().format('A'); // 'AM' or 'PM'
  }

  get f():any {return this.form.controls}
}
