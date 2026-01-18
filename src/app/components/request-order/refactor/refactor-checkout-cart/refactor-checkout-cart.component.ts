 
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { map, take } from 'rxjs';
import { CartService } from '../../../../services/cart.service';
import { DetailsService } from '../../../../services/details.service';
import { OrdersService } from '../../../../services/orders.service';
import { PublicService } from '../../../../services/public.service';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';
import { UnauthWishlistComponent } from '../../../../shared/unauth-wishlist/unauth-wishlist.component';
 
@Component({
  selector: 'refactor-checkout-cart',
  standalone: true,
  imports: [CommonModule ,RouterModule ,TranslateModule, FormsModule ,ReactiveFormsModule],
  templateUrl: './refactor-checkout-cart.component.html',
  styleUrl: './refactor-checkout-cart.component.scss',
 
})
export class RefactorCheckoutCartComponent implements OnInit {
  hide:boolean=true ;
  submitted:boolean=false;
  @Output()slide = new EventEmitter<any>();
  @Output()deleteCart = new EventEmitter<any>();
  @Input() data:any;
  public code:any='';
  cart_items:any=[];
  session_id:any=null;
  codeError:boolean=false;
  public subtotal_price:number=0;
  public total_price:number=0;
  public shipping_fee:number=0 ;
  public collection_fee:number=0;
  public wrapping_fee:number =0
  public discount:any=0;
  gift_item:any={};
  card_item:any={};
  public gift_price:number=0;   
  public card_price:number=0;
 
  item_price:number=0;
  cart_type:any ;
  counter:any=0;
  public gift_card_id:any ;
  public gift_box_id:any ;
  public refactor_type:any = this.route.snapshot.params['type'];
  public cart_id:number=0;
  public modalRef!:BsModalRef;
  button_title:any ='Checkout'; 
  constructor( private snackBar:MatSnackBar ,public refactor_service:RefactorCheckoutService,private modalService:BsModalService,private cart:CartService , private service:OrdersService  ,private translate:TranslateService,private toastr: ToastrService ,private router:Router , private route:ActivatedRoute , public public_service:PublicService, public details_service:DetailsService){
   // console.log("refactor_type",this.refactor_type !='instant')
    if(localStorage.getItem('session_id')){
      this.session_id=localStorage.getItem('session_id')
    }

    if(sessionStorage.getItem('gift')) {
      this.gift_item=JSON.parse(sessionStorage.getItem('gift') || '{}');
      this.gift_box_id=this.gift_item?.id
      this.gift_price=this.gift_item?.price || 0;
    }
    
    if(sessionStorage.getItem('card')) {
      this.card_item=JSON.parse(sessionStorage.getItem('card') || '{}');
      this.gift_card_id=this.card_item?.id
      this.card_price=this.card_item?.price || 0;
    }
 
    this.cart.getRefreshGift().subscribe((res:any)=>{ //.pipe(take(1))
      console.log("CCCCCCCCCC",res  ,this.refactor_type )
      if(res.is_deleted==false) {
        Object.entries(res).forEach((item:any)=>{
          switch(item[0]){
            case 'gift' : {
              this.gift_item=item[1];
              this.gift_box_id=this.gift_item?.id
              this.gift_price=Number(this.gift_item?.price) || 0;
               
              break ;
            };
            case 'card' : {
              this.card_item=item[1];
              this.gift_card_id=this.card_item?.id
              this.card_price=Number(this.card_item?.price) ||0 ;
              break ;
             };
           }
        })
      }
      else {
        Object.entries(res).forEach((item:any)=>{
          switch(item[0]){
            case 'gift' : {
              if(!this.isEmptyObject(item[1])) {
                this.gift_item={}
                this.gift_box_id=null
                this.gift_price=  0;
              }
              break ;
            };
            case 'card' : {
              if(!this.isEmptyObject(item[1])) {
                this.card_item={}
                this.gift_card_id=null
                this.card_price= 0;
              }
              break ;
             };
           }
        })
      }
     
      if(this.refactor_type !='instant') {
        const card_item_id:any=sessionStorage.getItem('cart_id')
        if(card_item_id) { //|| this.cart_id   //res.cart_item_id || this.cart_id
          let form :any = {
            cart_id : card_item_id , // res?.cart_item_id , //|| this.cart_id 
            promocode: this.code || null ,
            gift_box_id:this.gift_box_id ||  null,
            gift_card_id : this.gift_card_id ||  null  
          }

          console.log("instant",res  ,this.refactor_type )
          this.cartCalculations(form)
        }
      } 
     
    })
    
    // this.service.getRefreshDiscount().subscribe((res:any)=>{
    //   // console.log("getRefreshDiscount",res)
    //   this.total_price=0
    //   if(Object.keys(res).length!=0 && res?.page=='checkout') {
    //     this.cart_items=res.cart_items ;
    //     this.subtotal_price=res.subtotal_price;   
    //     this.total_price=res.total_price;
    //     this.shipping_fee=res.shipping_fee;
    //     this.discount=res.discount;
    //   }
    // })
 
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{ //soft service lists
      if(res){
        // this.service_lists_ids=res?.list 
       // console.log("getRefreshSelectedList",res,this.data )
        if(Object.keys(res?.list).length==0) {
          sessionStorage.removeItem('soft_list_ids')
          sessionStorage.removeItem('soft_list_names')
          sessionStorage.removeItem('soft_list_prices')
          sessionStorage.removeItem('soft_service_id')
        
        }
      }
    })
   
    /////////refactor/////////
    switch(this.refactor_type) {
      case 'ready_made' :{
        this.cart_type='ready_made';
        this.button_title=this.translate.instant('BUTTONS.CONTINUE_PAYMENT');  
        break; 
      }  
      case 'unready_made' :{
        this.cart_type='unready_made';
        this.button_title=this.translate.instant('BUTTONS.CONTINUE_DELIVERY'); 
        break; 
      }  
      case 'instant' :{
        this.cart_type='';
        this.button_title=this.translate.instant('BUTTONS.CONTINUE_PAYMENT'); 
        break; 
      }  
    } 
   
    /////////refactor/////////
  }
  public service_lists_names:any
  ngOnInit(): void {

      if(this.refactor_type!="instant") { // hard order divided into read_made or collective
        this.getCartItems();
        if(this.cart_type=='ready_made') {
          this.gift_price=0; 
          this.card_price=0;
        }
      }
      else { // soft order 
        this.item_price=0;
        this.gift_price=0; 
        this.card_price=0;
       
        let selected_names:any=sessionStorage.getItem("soft_list_names")
        let names:any =(JSON.parse(selected_names))
        if(names && names.length!=0) {
          this.service_lists_names=names
        }
        
        let selected_prices:any =sessionStorage.getItem("soft_list_prices")
        let prices:any=(JSON.parse(selected_prices))
        if(prices && prices.length!=0) {
         for(let i=0 ; i<prices.length ;i++) {
          this.item_price = this.item_price+(+prices[i])  
         }
        }   
        let soft  = JSON.parse(sessionStorage.getItem('soft_list_ids')||'{}')
        let soft_form :any = {
        service_id : this.data?.detail?.id  ,
        service_quantity:1,
        service_selected_list_ids: soft.service_selected_list_ids || null ,
        service_selected_list_items_ids:  soft.service_selected_list_items_ids||  null,
        promocode: this.code || null ,
        is_outside_delivery: this.details_service.service_in_out().type ? this.details_service.service_in_out().type :0
        
      }
 
      this.cartCalculationInstant(soft_form)
        // this.subtotal_price=Number(+this.data?.detail?.price_after_discount) + Number(+this.item_price);
        // this.shipping_fee=0 ; 
        // this.total_price=(this.subtotal_price + this.shipping_fee - this.discount + (+(this.data?.detail?.delivery_price ||0))) ; 
       } 
   
  }

  ngAfterViewInit(){
     
  }
 
  getCartItems(){
    // this.total_price=0;
    let selected_city ;
    const city =JSON.parse(localStorage.getItem('selected_countries') || '{}')
    if(Object.keys(city).length!=0){ 
     selected_city =JSON.parse(localStorage.getItem('selected_countries')|| '{}');
    }
    this.cart.cartShow(this.session_id,selected_city?.city_id).pipe(map((res:any)=>res['data'])).subscribe((items:any) => {
      if(items.length!=0){
        this.service.setdeleteRefresh(null)
        sessionStorage.setItem('expected_processing_time',items?.expected_processing_time)
        this.slide.emit({type:items?.shipment_type ,delete:true});
        
        this.cart_items=items['cart_items'];
        this.cart_id= items?.id
        if(items?.id) {
          let form :any = {
            cart_id :this.cart_id ,
            promocode: this.code || null ,
            gift_box_id:this.gift_box_id ||  null,
            gift_card_id : this.gift_card_id ||  null  
          }
         this.cartCalculations(form)
        }
       
      //   this.cart_items.forEach((cart:any) => {
         
      //   this.subtotal_price += (Number(cart?.cart_item_total_after_discount)* Number(cart?.quantity));
      //   this.subtotal_price=Number((this.subtotal_price).toFixed(2))
      //   if(this.subtotal_price>500){
      //     this.shipping_fee=0 ;
      //   }else {
      //     this.shipping_fee=30 ;
      //   }
      // });
     }
     else if(items.length==0){
       this.cart_items=[]
     }
      // this.total_price=this.subtotal_price + this.shipping_fee - this.discount;

      if(sessionStorage.getItem('promo_code')){
        this.code=sessionStorage.getItem('promo_code') 
        this.checkPromoCode()
      }
     },(err:any)=>{ 
      this.cart_items=[]
    //  console.log(" no items" )
      localStorage.removeItem('session_id')
      this.toastr.error(err.error.errors[0],'Error')
     }) 
  }
 
  editItem(item :any,cart_item_id:any ,quantity:any ,type:any) {
    this.router.navigate([`/${type}`,item?.id],{queryParams: {quantity:quantity , cart_item_id:cart_item_id}})  
    this.cart.setRefreshSelectedList({list:item.lists ,in_cart:true , cart_item_id:cart_item_id  , quantity:quantity})
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  updateItem(item_id:any ,item_quantity:any,btn_type:any,type:any , stock_quantity:any) {
    // this.subtotal_price=0;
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

     if((item_quantity>Number(stock_quantity)) && type=='product') {
      this.toastr.error(`${this.translate.instant('CART.AVAILABLE_QUANITY')} ${stock_quantity}`,'Error')
    }
    else {
      this.subtotal_price=0;
      this.cart.cartUpdate(form).subscribe((res:any)=>{
        this.cart_items=res?.data['cart_items'];
        this.cart_id=  res?.data?.id
        if (res?.status) {
          this.cart_items.forEach((cart:any) => {
            this.slide.emit({delete:true,type:res?.data?.shipment_type});
            // this.subtotal_price += (Number(cart?.cart_item_total_after_discount)* Number(cart?.quantity));
            // this.subtotal_price=Number((this.subtotal_price).toFixed(2)) 
            // if(this.subtotal_price>500){
            //   this.shipping_fee=0 ;
            // }else {
            //   this.shipping_fee=30 ;
            // }
            // this.total_price=this.subtotal_price + this.shipping_fee - this.discount ;
          });

          let form :any = {
            cart_id :  this.cart_id ,
            promocode: this.code || null ,
            gift_box_id:this.gift_box_id ||  null,
            gift_card_id : this.gift_card_id ||  null  
          }
         this.cartCalculations(form)
        }
       })
    }
  }
 
  cartCalculations(form:any) {
    this.cart.cartCalculate(form).subscribe((res:any)=>{
     //console.log("form checkout ",res)
      this.subtotal_price = res?.data?.total_before
      this.discount= res?.data?.discount_total
      this.total_price= res?.data?.total_after
      this.shipping_fee=res?.data?.shipping_fee
      this.wrapping_fee = res?.data?.wrapping_fee
      this.collection_fee = res?.data?.collection_fee
     
    },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })
  }

  cartCalculationInstant(form:any) {
    this.cart.cartInstantCalculate(form).subscribe((res:any)=>{
     console.log("form instant checkout ",res)
      this.subtotal_price = res?.data?.total_before_discount
      this.discount= res?.data?.discount
      this.total_price= res?.data?.total
      this.shipping_fee= 0
      this.wrapping_fee = 0
      this.collection_fee=0
    })
  }
 
  count:number=0;
 
  goNextStep(){
    this.count++;
    console.log(this.gift_item , this.refactor_type)
   if(!this.isEmptyObject(this.gift_item) && (this.refactor_type=='unready_made') ){
    this.toastr.error(this.translate.instant("CART.REQUIRED_GIFT"),'Error')
   }
   else {
     if(this.code && this.submitted && !this.codeError) {
     this.slide.emit({type:this.refactor_type,code:this.code});
     //console.log("else if")
    }else {
      this.slide.emit({type:this.refactor_type});
    }
   } 
   
   if(this.refactor_type=='unready_made' && this.count==0) {
    this.button_title = this.translate.instant('BUTTONS.CONTINUE_DELIVERY'); 
   }else{
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
    this.button_title = this.translate.instant('BUTTONS.CONTINUE_PAYMENT'); 
   }
  }
 
  deleteItem(type:any) {
    switch(type){
      case 'gift' : {
        this.gift_item={};
        this.gift_price=0;
        this.cart.setRefreshGift({is_deleted:true,gift:this.gift_item,card:this.card_item})
        sessionStorage.removeItem('gift')
       break ;
      };
      case 'card' : {
        this.card_item={};
        this.card_price=0;
        this.cart.setRefreshGift({is_deleted:true,gift:this.gift_item,card:this.card_item})
        sessionStorage.removeItem('card')
        break ;
       };
     }
    
  }
 
  deleteCartItem(id:any){
    // let del=this.cart_items.length
    this.cart.cartDelete(id).subscribe((res:any)=>{
    //  console.log("deleteItem",res)
      this.subtotal_price=0
      this.getCartItems();
      if((res?.items_count==0)) {
        this.service.setdeleteRefresh('delete')
        sessionStorage.removeItem('promo_code')
        this.public_service.setCartNotificationRefresh(0)
      }else {
        this.public_service.setCartNotificationRefresh(this.cart_items.length-1)
      }
     
    //  console.log("cart_itemscart_itemscart_itemscart_items",this.cart_items.length )
    },(err:any)=>{

    })
  }
  
  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }
  
 
  // getPromoCode(event:any){
  //   this.code=event.target.value
  //   console.log("code code code code" ,this.code)
  //    if(this.code.length!=0){
  //     this.codeError=false;
  //     this.discount=0 ;
  //     // this.total_price=this.subtotal_price + this.shipping_fee - this.discount ;
  //     sessionStorage.removeItem('promo_code')
  //   }
  //     let form :any = {
  //       cart_id :  this.cart_id ,
  //       promocode: (this.code.length!=0) ? this.code : null ,
  //       gift_box_id:this.gift_box_id ||  null,
  //       gift_card_id : this.gift_card_id ||  null  
  //     }
  //    this.cartCalculations(form)
  //   // }
  // }
  
  removePromoCode(){
    this.code='',
    this.discount=0;
    console.log("this.refactor_type",this.refactor_type)
    this.show_delete_link=false
    this.codeError=false
    if(this.refactor_type =='instant')  { 
      //console.log("data",this.data)
      let soft  = JSON.parse(sessionStorage.getItem('soft_list_ids')||'{}')
      let soft_form :any = {
      service_id : this.data?.detail?.id  ,
      service_quantity:1,
      service_selected_list_ids: soft.service_selected_list_ids || null ,
      service_selected_list_items_ids:  soft.service_selected_list_items_ids||  null,
      promocode: this.code || null ,
      is_outside_delivery: this.details_service.service_in_out().type ? this.details_service.service_in_out().type :0
    
    }
    this.cartCalculationInstant(soft_form)
    }
    else{
      let form :any = {
        cart_id : this.cart_id  ,
        promocode: this.code || null ,
        gift_box_id:this.gift_box_id ||  null,
        gift_card_id : this.gift_card_id ||  null   
      }
    this.cartCalculations(form)
    }
 
  }
  show_delete_link:boolean=false;
  checkPromoCode(){
    this.submitted=true;
    this.discount=0;
    this.show_delete_link=true
    if(this.code) {
      this.service.promoCode(this.code).subscribe((res:any)=>{
        this.codeError=false;
        this.code=res?.data?.code;
        sessionStorage.setItem('promo_code',this.code)
       
        if(this.refactor_type =='instant') {
            //console.log("data",this.data)
            let soft  = JSON.parse(sessionStorage.getItem('soft_list_ids')||'{}')
            let soft_form :any = {
            service_id : this.data?.detail?.id  ,
            service_quantity:1,
            service_selected_list_ids: soft.service_selected_list_ids || null ,
            service_selected_list_items_ids:  soft.service_selected_list_items_ids||  null,
            promocode: this.code || null ,
            is_outside_delivery: this.details_service.service_in_out().type ? this.details_service.service_in_out().type :0
            
          }
    
          this.cartCalculationInstant(soft_form)
        }
        else { 
      
          let form :any = {
            cart_id : this.cart_id  ,
            promocode: this.code || null ,
            gift_box_id:this.gift_box_id ||  null,
            gift_card_id : this.gift_card_id ||  null   
          }
          this.cartCalculations(form)
        }
      },(err:any)=>{
        this.codeError=true;
        this.toastr.error(err?.error?.errors[0],'Error')
      })
    }
  }
 
  addWishlistItem( type:any , id:any , in_wishlist:any , collection_id:any , provider_id:any) {
    if(localStorage.getItem('token')) {
      this.cart.addToWishList(type,id,(in_wishlist== false ) ? (null) :(collection_id)).subscribe((res:any)=>{
        if(res?.status) {
         // console.log("addToWishList",res)
          if(!res?.data?.in_wishlist) {
            this.snackBar.open('Added to Default!', 'Close', {
              duration:1000,
              horizontalPosition:'start',
              verticalPosition: 'bottom',
            })
          }else {
            this.snackBar.open('Remove Wishlist Item!', 'Close', {
              duration:1000,
              horizontalPosition:'start',
              verticalPosition: 'bottom',
            })
          }
          switch (type) {
            case 'product' : { 
              this.cart_items.forEach((providers:any,index:any) => {
                if(provider_id == providers?.id) {
                  this.cart_items[index].items.forEach((item:any ,i:any)=>{
                   //console.log("product",item?.product== id ,item?.product , id)
                    if(item.product?.id == id) { 
                      //console.log("res",res)
                      item.product.in_wishlist=res?.data?.in_wishlist;
                      item.product.wishlist_collection_id =res?.data?.collection_id;
                    }
                  })
                }
              }) 
              break; 
            }
            case 'service' : {
              this.cart_items.forEach((providers:any,index:any) => {
                if(provider_id == providers?.id) {
                  this.cart_items[index].items.forEach((item:any ,i:any)=>{
                    if(item.service?.id == id) { 
                      item.service.in_wishlist=res?.data?.in_wishlist;
                      item.service.wishlist_collection_id =res?.data?.collection_id;
                    }
                  })
                }
              }) 
              break; 
            }
          }
        }
        else {
          this.toastr.error(res?.errors[0],'Error');
        }
      },(err:any)=>{
        this.toastr.error(err?.error?.errors[0],'Error'); 
      })
    }
    else {
      this.modalRef = this.modalService.show(UnauthWishlistComponent, {class:'modal-md modal-dialog-centered'});
    }
  }

  goDetails(type:any, id:any) {
   this.router.navigate([`/${type}`,id])
  }
}

 
