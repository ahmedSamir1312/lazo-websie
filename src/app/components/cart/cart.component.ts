import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { map } from 'rxjs';
import { Router, RouterModule  } from '@angular/router';
 
@Component({
  selector: 'cart',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  hide:boolean=false ;
  @Output()cartEvent = new EventEmitter<boolean>();
  cart_items:any=[];
  session_id:any=null;

  public subtotal_price:number=0;
  total_price:number=0;
  shipping:number=0 ;

  constructor(private cart:CartService , private router:Router){
    if(localStorage.getItem('session_id')){
      this.session_id=localStorage.getItem('session_id')
    }
  }

  ngOnInit(): void {
   this.getCartItems();
  }

  cartMenuToggle(status:any) {
   this.cartEvent.emit(status);
  }

  goCheckout(){
    this.router.navigate(['/checkout']);
    this.cartMenuToggle(false) ; 
    this.hide==true
     
  }
  getCartItems(){
    this.cart.cartShow().pipe(map((res:any)=>res['data'])).subscribe((items:any) => {
      console.log("cartShow",items)
      if(items!=null){
          this.cart_items=items['cart_items']
          this.cart_items.forEach((cart:any) => {
          // this.counter++ ;
          this.subtotal_price += (Number(cart?.price)* Number(cart?.quantity))  ; 
          });
      }
      else {
         this.cart_items=[]
      }
     })
  }

  editItem(item_id:any ,type:any) {

  }

  updateItem(item_id:any ,item_quantity:any,btn_type:any) {
    this.subtotal_price=0;
    item_quantity = +item_quantity
       
     if(btn_type == false && item_quantity>1)
     {
      item_quantity--
     }
     if(btn_type == true)
     {
      item_quantity++
     }

     let form:any = {
      cart_item_id:item_id,
      quantity:item_quantity,
      // session_id:this.session_id||null
     }

     this.cart.cartUpdate(form).subscribe((res:any)=>{
      this.cart_items=res?.data['cart_items'];
      console.log("cartUpdate",res?.data)
      if (res?.status) {
        
        // if(btn_type){
        //   this.subtotal_price = this.subtotal_price +Number(res?.data?.price)
          
        // }else{
        //    this.subtotal_price = this.subtotal_price -Number(res?.data?.total)
        // }

        this.cart_items.forEach((cart:any) => {
          // this.counter++ ;
          this.subtotal_price += (Number(cart?.price)* Number(cart?.quantity))  ; 
        });

        console.log("subtotal_price update",this.subtotal_price)
      }
     })
  }

}
