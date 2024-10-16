import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';
import { DetailsService } from '../../services/details.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UnauthWishlistComponent } from '../unauth-wishlist/unauth-wishlist.component';
import { ShowForMsPipe } from '../../pipes/show-for-ms.pipe';
@Component({
  selector: 'vertical-gallery',
  standalone: true,
  imports: [ CarouselModule ,CommonModule, FormsModule ,ShowForMsPipe],
  templateUrl: './vertical-gallery.component.html',
  styleUrl: './vertical-gallery.component.scss'
})
export class VerticalGalleryComponent  implements OnInit{
  @Input('data') data:any ;
  public modalRef?: BsModalRef;
  public type:any= this.route.snapshot.params['type']
  public id:any= this.route.snapshot.params['id']
  list_form:any;
  sliderOptions: any = {
    loop: false,
    margin:12,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    lazyLoad: false,
    autoplay: true,
    slideTransition: "linear",
    smartSpeed: 500,
    navText: ["", ""],
    nav: false,
    responsive:{
        0:{
            items:1,
        },
    }
  };
  @Output() ShowCart = new EventEmitter<boolean>();
  addedWishlist:boolean=true;
  startPosition: number = 0;
  productImages:any=[]
  addedToCart:number=0;
  cart_status:boolean=false ;
  service_type:any;
  cart_data:any;
  cart_item_id:any;
  cart_item_quantity:any=0;
 constructor(private router:Router,private route:ActivatedRoute , private cart:CartService , private toastr:ToastrService ,private service:DetailsService ,public modalService: BsModalService ) {
  this.cart.getRefreshSelectedList().subscribe((res:any)=>{
    console.log("getRefreshSelectedList",res)
      if(Object.keys(res?.list).length!=0) {
        this.list_form=res?.list;
      }
      else {
        this.list_form={};
      }
      this.cart_status=res?.in_cart
      if(res?.btn_status){
        this.addedToCart =1
      }
       else {
        this.addedToCart = (this.cart_status) ? 2 : 0
       }
      // // this.addedToCart= (this.addedToCart == 0 && this.cart_status) ? 1 :2
      console.log("this.cart_status",this.cart_status,this.addedToCart )
    })  
}

  ngOnInit(): void {
    this.productImages=this.data?.images;
    this.addedWishlist=this.data?.wishlist;
    this.cart_status =this.data?.in_cart ;
    this.addedToCart = (this.cart_status) ? 2 : 0
    this.cart_item_id=this.data?.cart_item_id ;
    this.service_type=this.data?.service_type;
  
    //  this.cart.getCartDeleteItem().subscribe((res:any)=>{
    //   // console.log("ressssssssss",res[1])
    //   if(res[0]==true ) {
    //     this.addedToCart='Add To Cart'
    //     this.cart_status =res[1]
    
    //   }
    // })

    this.route.queryParams.subscribe((params:any) => { 
      // console.log("params",params)
      if( Object.keys(params).length!=0){
       this.cart_item_quantity =params.quantity  
      }
      else {
        this.cart_item_quantity=this.data?.cart_item_quantity;
      }
    })
  }
  
  changeimage(image: any){
    this.startPosition = image;
  }

  isDragging(e:any){
    this.startPosition = e.data.startPosition
  }
  
  prepareCartItem(){
 
  let form:any ;
  let session:any =localStorage.getItem('session_id');
  if( this.cart_status ==true) {
    // this.addedToCart =3
    switch(this.type) {
      case 'product': {
        form= {
          ...this.list_form,
          cart_item_id: this.cart_item_id ,
          quantity: this.cart_item_quantity  
        }
        this.updateItem(form)
        break ;
      }
      case 'service':{
        form= {
          ...this.list_form,
          cart_item_id: this.cart_item_id ,
          quantity: this.cart_item_quantity  
        }
        this.updateItem(form)
        break ;
      }
    }
    
  }
  else {
   
    switch(this.type) {
      case 'product': {
        form = {
          ...this.list_form,
          product_id :this.id, 
          product_quantity:1,
          session_id:session?session:null
        }
        this.addItem(form)
        break ;
      }
      case 'service':{
        form = {
          ...this.list_form,
          service_id :this.id, 
          service_quantity:1,
          session_id:session?session:null
        }
        this.addItem(form)
        break ;
      }
    }
  }
  console.log("form",form)
  }
  
  addItem(form:any) {
    this.cart.addItemToCart(form).subscribe((res:any)=>{
      console.log("addItem",res)
      if(res?.status) {
        this.addedToCart =1
        this.cart.setRefreshSelectedList({list:{ product_selected_list_ids :form?.product_selected_list_ids , product_selected_list_items_ids : form?.product_selected_list_items_ids} , in_cart:true , btn_status:1})
       // this.data.in_cart=true; // Entered edit mode
        // this.addedToCart='Added';
        if(res?.data?.session_id){
          localStorage.setItem("session_id",res?.data?.session_id) 
        }

        this.toastr.success(res?.message ,'Success');

        res?.data?.cart_items.forEach((item:any) => { 
          switch(this.type) {
           case 'product': {
            if(item.product_id==this.id) {
              this.cart_item_id=item?.product?.cart_item_id ;
              this.cart_item_quantity=item?.product?.cart_item_quantity
            }
            break ;
           }
           case 'service': {
            if(item.service_id==this.id) {
              this.cart_item_id=item?.service?.cart_item_id ;
              this.cart_item_quantity=item?.service?.cart_item_quantity
            }
            break ;
           }
          }
          
        });
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
     },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error');
    })
  }
  updateItem(form:any) {
    this.cart.cartUpdate(form).subscribe((res:any)=>{
      console.log("cartUpdate",res)
      if(res?.status) {
        this.addedToCart =3
        // this.addedToCart=true; //   edit mode
    //  this.data.in_cart=true; // Entered edit mode
      // this.addedToCart='Saved'; 
      if(res?.data?.session_id){
          localStorage.setItem("session_id",res?.data?.session_id) 
        }
        this.toastr.success(res?.message ,'Success');
       
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
     },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error');
    })
  }

  addToWishList() {
    this.cart.addToWishList(this.type,this.id).subscribe((res:any)=>{
      if(res?.status) {
        this.toastr.success(res?.message ,'Success');
         switch (this.type) {
          case 'product' : {
            this.service.productDetails(this.id).subscribe((res:any)=>{
               this.addedWishlist=res?.data?.in_wishlist
            }) 
            break; 
          }
          case 'service' : {
             this.service.serviceDetails(this.id).subscribe((res:any)=>{
              this.addedWishlist=res?.data?.in_wishlist
            }) 
            break; 
          }
        }
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
    },(err:any)=>{
      if(err?.error?.errors) {
        this.toastr.error(err?.error?.errors[0],'Error'); 
      }else {
        // this.toastr.error(err?.error?.message,'Error'); 
        if(err?.error?.message=="Unauthenticated.") {
          this.modalRef = this.modalService.show(UnauthWishlistComponent, {class:'modal-md modal-dialog-centered'});
        } 
      }
    })
  }

  softServiceInstantOrder() {
    // this.cart.instantOrder('f').subscribe((res:any)=>{
    //   // service_id , service_quantity , service_selected_list_ids , service_selected_list_items_ids , payment_method , promocode , 
    //   //  receiver_name , receiver_phone_number ,card_message , card_from , card_to
    // },(err:any)=>{

    // })
  }
}
