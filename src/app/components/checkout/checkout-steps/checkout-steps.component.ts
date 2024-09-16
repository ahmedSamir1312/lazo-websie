import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
 
@Component({
  selector: 'checkout-steps',
  standalone: true,
  imports: [CommonModule ,FormsModule , ReactiveFormsModule, ],
  templateUrl: './checkout-steps.component.html',
  styleUrl: './checkout-steps.component.scss'
})
export class CheckoutStepsComponent implements OnInit {
  @Input('data') data:any ;
  constructor() {}
  
  ngOnInit(): void {
    // console.log("type",this.data)
  }

}
 