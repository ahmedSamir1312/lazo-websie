import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CartService } from '../../../../services/cart.service';
 
 
 
@Component({
  selector: 'checkout-steps',
  standalone: true,
  imports: [CommonModule ,TranslateModule,FormsModule , ReactiveFormsModule ],
  templateUrl: './checkout-steps.component.html',
  styleUrl: './checkout-steps.component.scss'
})
export class CheckoutStepsComponent implements OnInit {
  @Input('data') data:any ;
  items:any;
  type:any;
  @Output()giftBox = new EventEmitter<any>();
  @Output()giftCard = new EventEmitter<any>();
  constructor(private cart:CartService) {
  }
  
  ngOnInit(): void {
    this.items=this.data;
    // this.items.selected=false;
    switch(Object.keys(this.data)[0]) {
      case 'gifts' : {
         this.items=this.data['gifts'];  
         if(this.data.index==0) {  //here
         //console.log("this.data['gifts']",this.items)
         this.giftBox.emit({gifts:this.items})  
         this.items.selected=true; 
         }
      
         this.type='gifts';
         break;
      };
      case 'cards' : {
        this.items=this.data['cards']
        this.type='cards';
        break;
      };
    }
  }

  addGift(item:any){
    switch(this.type) {
      case 'gifts' : {
         this.giftBox.emit({gifts:item})
       // this.items.selected=true;
         break;
      };
      case 'cards' : {
        this.giftCard.emit({cards:item})
       // this.items.selected=true;
        break;
      };
    }
  }
}
 