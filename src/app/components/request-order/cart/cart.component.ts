import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { map } from 'rxjs';
import { ActivatedRoute, Router, RouterModule  } from '@angular/router';
 
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../services/cart.service';
import { OrdersService } from '../../../services/orders.service';
 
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
  public shipping_fee:number=0 ;
  public subtotal_price:number=0;
  public total_price:number=0;
  public shipping:number=0 ;
  public code:any ;
  public discount:number=0 ;
  public quantity:number=0
  public route_id:any;
  constructor(private cart:CartService , private router:Router ,private route :ActivatedRoute, private service:OrdersService , private toastr:ToastrService){
    const urlTree = this.router.parseUrl(this.router.url);
    const segmentGroup = urlTree.root.children['primary'];  
    if (segmentGroup) {
      const segments = segmentGroup.segments;
      this.route_id = segments[1]?.path;   
    }
  
    if(localStorage.getItem('session_id')){
      this.session_id=localStorage.getItem('session_id')
    }

    if(sessionStorage.getItem('promo_code')){
      this.code=sessionStorage.getItem('promo_code')  
    }
  }

  ngOnInit(): void {
   this.getCartItems();
  }
 
  cartMenuToggle(status:any) {
    this.hide=status
    this.cartEvent.emit(status);
  }

  goCheckout(){
    this.hide==true
    this.cartMenuToggle(false) ; 
   if(this.router.url=='/checkout'){
      this.service.setRefreshDiscount({page:'checkout',cart_items:this.cart_items ,subtotal_price:this.subtotal_price ,total_price:this.total_price , shipping_fee:this.shipping_fee , discount:this.discount})
    }else {
     this.router.navigate(['/checkout']);
    }
  }

  getCartItems(){
    this.cart.cartShow(this.session_id).pipe(map((res:any)=>res['data'])).subscribe((items:any) => {
      if(items!=null){
          this.cart_items=items['cart_items']
          // console.log("cart_items",this.cart_items)
          this.cart_items.forEach((cart:any) => {
          this.quantity=cart?.quantity
          this.subtotal_price += (Number(cart?.price)* Number(cart?.quantity))  ; 
          this.subtotal_price=Number((this.subtotal_price).toFixed(3))

          if(this.subtotal_price>500){
            this.shipping_fee=0 ;
          }
          else {
            this.shipping_fee=30 ;
          }
          this.total_price=this.subtotal_price + this.shipping_fee + this.discount  ;
         
        });
      }
      else {
        this.cart_items=[]
      }

      if(this.code){
        // console.log("getCartItems",this.subtotal_price,this.shipping_fee)
        this.getDiscountValue(this.code)
      }
      
     },(err:any)=>{
      this.cart_items=[]
      localStorage.removeItem('session_id')
      this.toastr.error(err.error.errors[0],'Error')
     })
  }

  getDiscountValue(code:any){
    this.service.promoCode(code).subscribe((res:any)=>{
      if(res?.data?.type=="percent") {
        this.discount=(this.subtotal_price*(res?.data?.value))/100 ;
        this.discount=Number((this.discount).toFixed(3)) 
      }
      else {
        this.discount=res?.data?.value;
      }
      this.total_price=this.subtotal_price + this.shipping_fee + this.discount ;
    },(err:any)=>{
      this.discount=0;
      // this.toastr.error('Error',err?.error?.errors[0])
    })
    
  }

  editItem(item_id:any ,quantity:any,type:any) {
    this.quantity=quantity
    this.router.navigate([`/${type}`,item_id], {queryParams: { 'quantity': this.quantity} }).then(()=>{
     this.cartMenuToggle(false)
    }).then(()=>{
      document.body.style.overflowY = 'auto';
    }) 
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  
  }

  updateItem(item_id:any ,id:any,type:any,item_quantity:any,btn_type:any) {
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
      //session_id:this.session_id||null
     }
    this.quantity=item_quantity;

    this.cart.cartUpdate(form).subscribe((res:any)=>{
      this.cart_items=res?.data['cart_items'];
      if (res?.status) {
        this.cart_items.forEach((cart:any) => {
       
          this.subtotal_price += (Number(cart?.price)* Number(cart?.quantity))  ; 
          this.subtotal_price=Number((this.subtotal_price).toFixed(3))

          if(this.subtotal_price>500){
            this.shipping_fee=0 ;
          }
          else {
            this.shipping_fee=30 ;
          }

        this.total_price=this.subtotal_price + this.shipping_fee + this.discount ;
        this.cartMenuToggle(true) // to prevent closing cart in case of update quantity in url 
        switch(type){ // to update quantity for specific 
          case 'product':{
            if(id==this.route_id){
              this.router.navigate([], { 
                relativeTo: this.route, 
                queryParams: { quantity: this.quantity},
                queryParamsHandling: 'merge'
              }); 
            }
            break;
          }
          case 'service':{
            if(id==this.route_id){
              this.router.navigate([], { 
                relativeTo: this.route, 
                queryParams: { quantity: this.quantity},
                queryParamsHandling: 'merge'
              }); 
            }
            break;
          }
        }
           
        });
      }
    }) 
  }

  deleteItem(cart_item_id:any ,item:any){
    this.cart.cartDelete(cart_item_id).subscribe((res:any)=>{
      // console.log("deleteItem",res)
      this.subtotal_price=0
      this.getCartItems(); 
      this.cart.setCartDeleteItem([true,item]) 
      // this.router.navigate([], { 
      //   relativeTo: this.route, 
      //   // queryParams: { quantity: this.quantity},
      //   queryParamsHandling: 'merge'
      // }); 
      // this.router.routeReuseStrategy.shouldReuseRoute = function () {
      //   return false;
      // };
    },(err:any)=>{

    })
  }

}
