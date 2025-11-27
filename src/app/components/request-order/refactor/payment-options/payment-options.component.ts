import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'payment-options',
  standalone: true,
  imports: [CommonModule,FormsModule ,ReactiveFormsModule ,TranslateModule], 
  templateUrl: './payment-options.component.html',
  styleUrl: './payment-options.component.scss'
})
export class PaymentOptionsComponent {
   form!:FormGroup; 
   @Output() paymentEvent  = new EventEmitter<any>();
   constructor(private formBuilder:FormBuilder) {
    this.form = this.formBuilder.group({
      payment_method :[null , Validators.required]
    })
    this.form.valueChanges.subscribe(()=>{
      console.log("payment", this.form.value)
      this.paymentEvent.emit(this.form.value)
    })
   }
}
