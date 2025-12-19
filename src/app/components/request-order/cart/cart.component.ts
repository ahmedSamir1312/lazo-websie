// #region imports
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router, RouterModule  } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../services/cart.service';
import { OrdersService } from '../../../services/orders.service';
import { Location } from '@angular/common';
import { PublicService } from '../../../services/public.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { UnauthWishlistComponent } from '../../../shared/unauth-wishlist/unauth-wishlist.component';
// import { NewWishlistFolderComponent } from '../../account/wishlist-collections/new-wishlist-folder/new-wishlist-folder.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { MatSnackBar } from '@angular/material/snack-bar';
import {DetailsService} from '../../../services/details.service'
// import { timer } from 'rxjs';
// #endregion
@Component({
  selector: 'cart',
  standalone: true,
  imports: [CommonModule ,TranslateModule,RouterModule],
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
  public cart_type:any; 
  public list:any
  public item_id:any;
  public packaging_fee:any ;
  toggle:boolean=false;
  modalRef!:BsModalRef ;
 
  constructor(private cart:CartService ,private product_service:DetailsService
     ,private snackBar:MatSnackBar, private modalService:BsModalService,private location: Location, private router:Router ,private route :ActivatedRoute , private spinner:NgxSpinnerService, private translate:TranslateService ,private public_service:PublicService,private service:OrdersService , private toastr:ToastrService ){
    // sessionStorage.removeItem('cart_count')
    const urlTree = this.router.parseUrl(this.router.url);
    const segmentGroup = urlTree.root.children['primary'];  
    if (segmentGroup) {
      const segments = segmentGroup.segments;
      this.route_id = segments[0]?.path; 
      this.item_id = segments[1]?.path; 
      // console.clear()
      // console.log(" this.route_id", this.route_id)
    }
  
    if(localStorage.getItem('session_id')){
      this.session_id=localStorage.getItem('session_id')
    }

    if(sessionStorage.getItem('promo_code')){
      this.code=sessionStorage.getItem('promo_code')  
    }

    // this.cart.getRefreshSelectedList().subscribe((res:any)=>{ 
    //   this.list=res.list
    //   console.log("list",this.list)
    // })

  }
  
  ngOnInit(): void {
   this.getCartItems();
 }
   
  cartMenuToggle(status:any) {
    this.hide=status
    this.cartEvent.emit(status);
    if((this.route_id=='ready_made')|| (this.route_id=='unready_made')||(this.route_id=='instant')){
      this.service.setRefreshDiscount({page:'checkout',cart_items:this.cart_items ,subtotal_price:this.subtotal_price ,total_price:this.total_price , shipping_fee:this.shipping_fee , discount:this.discount})
    }
  }
  cart_item:any;
  goCheckout(){
    this.hide==true
    this.cartMenuToggle(false) ; 
    this.service.setdeleteRefresh(null)
    // if(this.route_id!='checkout'){
      // if(this.cart_type=="ready_made") {
        // this.router.navigate(['/checkout'], {queryParams: { 'type': "packaged"}});
     //console.log("cart_type",this.cart_type)
     this.router.navigate([`/${this.cart_type}`]);
      // this.cart.setRefreshGift({is_deleted:false,gift:{},card:{},cart_item_id:this.cart_item}) //delete this line
      // }
      // else { //collective cart so user should select gift 
       // this.router.navigate(['/checkout']);
      //  this.router.navigate(['/unready_made']);
      // }
    // }  
   
  }

  getCartItems(){
    let total:any=0 ;
    this.toggle=true;
    this.spinner.show()
    let selected_city ;
    const city =JSON.parse(localStorage.getItem('selected_countries') || '{}')
    if(Object.keys(city).length!=0){ 
     selected_city =JSON.parse(localStorage.getItem('selected_countries')|| '{}');
    }
    this.cart.cartShow(this.session_id,selected_city?.city_id).subscribe((res:any) => { //.pipe(map((res:any)=>res['data']))
      this.spinner.hide()
      this.toggle=false;
      if(res?.data.length!=0){
          this.cart_type=res?.data?.shipment_type ;
          this.cart_item=res?.data?.id
          sessionStorage.setItem('expected_processing_time',res?.data?.expected_processing_time)
          this.cart_items=res['data']['cart_items']
          total = this.cart_items.reduce((total:any, item:any) => total + item.items.length, 0)
          sessionStorage.setItem('cart_count',total)
          this.public_service.setCartNotificationRefresh(total)

           
          //console.log("cart_items",this.cart_items)
          //   this.cart_items.forEach((cart:any) => {
          //   this.quantity=cart?.quantity
          //   this.subtotal_price += (Number(cart?.cart_item_total_after_discount)* Number(cart?.quantity))  ; 
          //   this.subtotal_price=Number((this.subtotal_price).toFixed(2))
          //   if(this.subtotal_price>500){
          //     this.shipping_fee=0 ;
          //   }
          //   else {
          //     this.shipping_fee=30 ;
          //   }
          //   this.total_price=this.subtotal_price + this.shipping_fee-this.discount  ;
         // });
      
        let form :any = {
          cart_id : res?.data?.id ,
          promocode: this.code || null ,
          gift_box_id: null ,
          gift_card_id : null
        }
       this.cartCalculations(form)
      }
      else {
        this.cart_items=[]
      }

      // if(this.code){
      //   this.getDiscountValue(this.code)
      // }
      
     },(err:any)=>{
      this.spinner.hide()
        this.cart_items=[];
        this.toggle=false;
        localStorage.removeItem('session_id')
        if(err?.error?.errors) {
          if(!(localStorage.getItem('token'))&& !(localStorage.getItem('session_id'))) {
            return;
          }else {
            this.toastr.error(err?.error?.errors[0],'Error')
          }
        }
     })
  }

  // getDiscountValue(code:any){
  //   this.service.promoCode(code).subscribe((res:any)=>{
  //     if(res?.data?.type=="percent") {
  //       this.discount=(this.subtotal_price*(res?.data?.value))/100 ;
  //       this.discount=Number((this.discount).toFixed(2)) 
  //     }
  //     else {
  //       this.discount=res?.data?.value;
  //     }
  //     this.total_price=this.subtotal_price + this.shipping_fee- this.discount ;
  //   },(err:any)=>{
  //     this.discount=0;
  //     // this.toastr.error('Error',err?.error?.errors[0])
  //   })
    
  // }

  editItem(item:any ,quantity:any,type:any,cart_item_id:any) {
    this.quantity=quantity
    this.router.navigate([`/${type}`,item?.id], {queryParams: { 'quantity': this.quantity , cart_item_id:cart_item_id  } }).then(()=>{ //case:'edit'+(10*Math.random()).toFixed()
    sessionStorage.setItem('list',JSON.stringify(item.lists))
    this.cart.setRefreshEditedList( item.lists ) 
    document.body.style.overflowY = 'auto';
     
    }).then(()=>{
      this.cartMenuToggle(false)
      this.cart.setRefreshSelectedList({list:item.lists ,in_cart:true , cart_item_id:cart_item_id  , quantity:this.quantity})
    }) 
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  
  }

  updateItem(item_id:any,type:any ,id:any,item_quantity:any,btn_type:any ,cart_item_id:any, lists:any,stock_quantity:any) {
    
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
     }
  
    this.quantity=item_quantity;
    
      if((this.quantity>Number(stock_quantity)) && type=='product') {
        this.toastr.error(`${this.translate.instant('CART.AVAILABLE_QUANITY')} ${stock_quantity}`,'Error')
      }
      else {
        this.subtotal_price=0;
        this.spinner.show()
        this.cart.cartUpdate(form).subscribe((res:any)=>{
          this.spinner.hide();
          this.cart_items=res?.data['cart_items'];
          if (res?.status) {
            this.cart_items.forEach((cart:any) => {
            //   this.subtotal_price += (Number(cart?.cart_item_total_after_discount)* Number(cart?.quantity))  ; 
               
            //   this.subtotal_price=Number((this.subtotal_price).toFixed(2))
    
            //   if(this.subtotal_price>500){
            //     this.shipping_fee=0 ;
            //   }
            //   else {
            //     this.shipping_fee=30 ;
            //   }
            // this.total_price=this.subtotal_price + this.shipping_fee -this.discount ;
            this.cartMenuToggle(true) // to prevent closing cart in case of update quantity in url.
    
             this.cart.setRefreshSelectedList({list:lists ,in_cart:true, id:id , cart_item_id:cart_item_id, quantity:this.quantity}) // to change details button from add to cart to save change in case of change cart item quantity
            
            });
           
            let form :any = {
              cart_id : res?.data?.id ,
              promocode: this.code || null ,
              gift_box_id: null ,
              gift_card_id : null
            }
            this.cartCalculations(form)
          }
        },(err:any)=>{
          this.spinner.hide();
        }) 
      }
    
  }
  addWishlistItem( type:any , id:any , in_wishlist:any , collection_id:any , provider_id:any) {
    if(localStorage.getItem('token')) {
      this.cart.addToWishList(type,id,(in_wishlist== false ) ? (null) :(collection_id)).subscribe((res:any)=>{
        if(res?.status) {
         //console.log("addToWishList",res)
          if(res?.data?.in_wishlist) {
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
                  this.cart_items[index].items.forEach((item:any)=>{
                    if(item?.product?.id == id) { 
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
                  this.cart_items[index].items.forEach((item:any)=>{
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

  deleteItem(cart_item_id:any , id:any ,type:any){
    this.spinner.show();
    this.cart.cartDelete(cart_item_id).subscribe((res:any)=>{
      this.spinner.hide();
      this.subtotal_price=0
      this.getCartItems(); 
      if((res?.items_count==0)) {
       sessionStorage.setItem('cart_count','0') 
       sessionStorage.removeItem('promo_code')
       this.public_service.setCartNotificationRefresh(0)
      
      }
    
      if(this.item_id==id) { 
        this.removeQueryParam('quantity')
        this.removeQueryParam('case')
        this.cart.setRefreshSelectedList({list:{}  , cart_item_id:cart_item_id ,id:id , quantity:0}) // in_cart:false  ,
      }
     
    },(err:any)=>{
      this.spinner.hide();
    })
  }

  cartCalculations(form:any) {
    console.log("form",form)
    sessionStorage.setItem('cart_id',form?.cart_id)
    this.cart.cartCalculate(form).subscribe((res:any)=>{
      this.subtotal_price = res?.data?.total_before
      this.discount= res?.data?.discount_total
      this.total_price= res?.data?.total_after
      this.shipping_fee=res?.data?.shipping_fee
      this.packaging_fee = res?.data?.packaging_fee
    })
  }

  removeQueryParam(paramKey: string) {
    const currentUrl = this.location.path(); // Get the current URL with query params
    const urlParts = currentUrl.split('?');

    if (urlParts.length > 1) {
      const baseUrl = urlParts[0];
      const queryParams = new URLSearchParams(urlParts[1]);

      queryParams.delete(paramKey); // Remove the specific query param

      const newUrl = queryParams.toString() 
        ? `${baseUrl}?${queryParams.toString()}`
        : baseUrl;

      this.location.replaceState(newUrl); // Update the URL without navigating
    }
  }

  goDetails(id:any,type:any){
    this.router.navigate([`/${type}`,id]);
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
        return false;
    };
    this.cartMenuToggle(false);
  }
}
