import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  hide:boolean=false ;
  @Output()cartEvent = new EventEmitter<boolean>();

  constructor(){}

  ngOnInit(): void {
 
  }

  cartMenuToggle(status:any) {
   // console.log(this.hide ,this.hide)
    this.cartEvent.emit(status);
  }

}
