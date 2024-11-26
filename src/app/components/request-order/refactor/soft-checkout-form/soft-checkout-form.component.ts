import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'soft-checkout-form',
  standalone: true,
  imports: [CommonModule, FormsModule ,ReactiveFormsModule,MatDatepickerModule, MatFormFieldModule ,MatNativeDateModule ,MatInputModule],
  templateUrl: './soft-checkout-form.component.html',
  styleUrl: './soft-checkout-form.component.scss'
})
export class SoftCheckoutFormComponent implements OnInit {
  form!:FormGroup ;
  show_time_range:boolean=false ;
  @Output()soft = new EventEmitter<any>();

  constructor(private formBuilder:FormBuilder) {}
  
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      // payment_method:['Credit Card'],
      // promocode:[null], 
      // service_id : [null, Validators.required],
      // service_quantity : [null, Validators.required], 
      // service_selected_list_ids : [null], 
      // service_selected_list_items_ids : [null], 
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
        // payment_method:'Credit Card' ,
        // promocode:soft?.promocode || null,
        // service_id :soft?.service_id || null ,
        // service_quantity :soft?.service_quantity || null ,
        // service_selected_list_ids : soft?.service_selected_list_ids || null , 
        // service_selected_list_items_ids : soft?.service_selected_list_items_ids || null , 
        delivery_time: soft?.delivery_time || null ,
        delivery_date:soft?.delivery_date || null ,
        receiver_name:soft?.receiver_name || null ,
        receiver_phone_number:soft?.receiver_phone_number || null ,
        card_to:soft?.card_to || null , 
        card_from:soft?.card_from || null ,  
        card_message :soft?.card_message || null ,
      })
    }


    this.form.valueChanges.subscribe((value) => {
      if(this.form.valid)
      this.soft.emit(this.form.value)
      // console.log('soft Form value changed:', this.form.value);
    });
  }

  get f():any {return this.form.controls}
}
