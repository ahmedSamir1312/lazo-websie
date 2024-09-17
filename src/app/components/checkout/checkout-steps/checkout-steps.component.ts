import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
 
 
@Component({
  selector: 'checkout-steps',
  standalone: true,
  imports: [CommonModule ,FormsModule , ReactiveFormsModule, ],
  templateUrl: './checkout-steps.component.html',
  styleUrl: './checkout-steps.component.scss'
})
export class CheckoutStepsComponent implements OnInit {
  @Input('data') data:any ;
  items:any;
  type:any;
  @Output()giftBox = new EventEmitter<any>();
  @Output()giftCard = new EventEmitter<any>();
  constructor() {}
  
  ngOnInit(): void {
    this.items=this.data;
    // this.items.selected=false;

    switch(Object.keys(this.data)[0]) {
      case 'gifts' : {
         this.items=this.data['gifts'];
         this.type='gifts';
         break;
      };
      case 'cards' : {
        this.items=this.data['cards']
        this.type='cards';
        break;
      };
    }
    // console.log("items",this.items)
  }

  addGift(id:any){
    switch(this.type) {
      case 'gifts' : {
         this.giftBox.emit({gifts:id})
        //  this.items.selected=true;
         break;
      };
      case 'cards' : {
        this.giftCard.emit({cards:id})
        // this.items.selected=true;
        break;
      };
    }
  }
}
 