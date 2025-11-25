import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);
 
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { TimeDateCalenderComponent } from '../time-date-calender/time-date-calender.component';
import { CountryISO, NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { DetailsService } from '../../../../services/details.service';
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
  public currentTimePeriod: any = dayjs();
  public startTime = dayjs("09:00 AM", "hh:mm A");
  public endTime = dayjs("03:00 PM", "hh:mm A");

  am_time:boolean=false;
  pm_time:boolean=false;
  CountryISO = CountryISO;
  soft_list_id:any;
  constructor(private formBuilder:FormBuilder ,private refactor_service:RefactorCheckoutService ,public modalService: BsModalService , private service:DetailsService) {

    const parsed = JSON.parse(sessionStorage.getItem('soft_list_ids') || '{}');
    if (Object.keys(parsed).length !== 0) {
      this.soft_list_id = parsed;
     //console.log("soft_list_id", this.soft_list_id);
    }

    this.form = this.formBuilder.group({
      delivery_time:[null, Validators.required],
      delivery_date:[null, Validators.required],
      receiver_name:[null, Validators.required ],
      intl_phone:[null,Validators.required],
      receiver_phone_number:[null,Validators.required ], //[Validators.pattern("^(5)([0-9]){8,10}$") ]
      card_to:[null], 
      card_from:[null],  
      card_message :[null],
      service_selected_list_ids:[null],
      service_selected_list_items_ids:[null],
      is_outside_delivery:[null]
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
        service_selected_list_ids:this.soft_list_id?.service_selected_list_ids || null,
        service_selected_list_items_ids:this.soft_list_id?.service_selected_list_items_ids || null,
        is_outside_delivery:this.service.service_in_out().type ?  this.service.service_in_out().type :0
      })
    }

       

    this.refactor_service.getFormValidation().subscribe((res:any)=>{
      if(res==false) {
        this.submitted=true;
      } 
    })
  
  }
 
  ngOnInit(): void {
    this.form.valueChanges.subscribe((value) => {
      // if(this.form.valid) {}
      this.soft.emit({form:this.form.value,status:this.form.valid})
      // console.log('soft Form value changed:', this.form.value);
    });
  }
  
  blockInvalidPaste(e: ClipboardEvent) {
    const text = e.clipboardData?.getData('text') ?? '';
    if (/\D/.test(text)) {
      e.preventDefault(); // يمنع اللصق كله
    }
  }
  
  getPhoneNumber() {
    this.form.patchValue({
      receiver_phone_number:this.form.value.intl_phone?.internationalNumber
    }) 
  }
   
  
  public modalRef?: BsModalRef;
  selected_date_time:any =''
  openCalenderModel(){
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
