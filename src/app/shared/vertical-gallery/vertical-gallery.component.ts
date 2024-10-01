import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';
import { DetailsService } from '../../services/details.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UnauthWishlistComponent } from '../unauth-wishlist/unauth-wishlist.component';
@Component({
  selector: 'vertical-gallery',
  standalone: true,
  imports: [ CarouselModule ,CommonModule, FormsModule],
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
  addedToCart:boolean=false;

  public cart_item_id:any;
  public quantity:any;
  cart_data:any;

  constructor(private route:ActivatedRoute , private cart:CartService , private toastr:ToastrService ,private service:DetailsService ,public modalService: BsModalService ) {
  // console.log("route",this.type,this.id)
    this.cart.getRefreshList().subscribe((res:any)=>{
      if(res && res!=true ){ // typeof(res)!='boolean'
        this.list_form=res
      }
    })

    this.cart_data=JSON.parse(sessionStorage.getItem('edit_cart') || '{}')   
    if(Object.keys(this.cart_data).length!=0) {
      this.cart_item_id=this.cart_data?.id
      this.quantity=this.cart_data?.quantity
    }
  }

  ngOnInit(): void {
    this.productImages=this.data?.images;
    this.addedWishlist=this.data?.wishlist;
    this.addedToCart=this.data?.in_cart; 
  }
  
  changeimage(image: any){
    this.startPosition = image;
  }

  isDragging(e:any){
    this.startPosition = e.data.startPosition
  }

  prepareCartItem(){
  if(this.addedToCart) {
    this.cart.setRefreshList(true)
    //update cart 
  }
  else {
    let form:any ;
    let session:any =localStorage.getItem('session_id');
     switch(this.type) {
       case 'product': {
         form = {
           ...this.list_form,
           product_id :this.id, 
           product_quantity:1,
           session_id:session?session:null
         }
         console.log("form",form)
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
         console.log("form",form)
         this.addItem(form)
         break ;
       }
     }
  }
  
   
  }
  
  addItem(form:any) {
    this.cart.addItemToCart(form).subscribe((res:any)=>{
      console.log(res)
      if(res?.status) {
        if(res?.data?.session_id){
          localStorage.setItem("session_id",res?.data?.session_id) 
        }
        this.toastr.success(res?.message ,'success');
        this.addedToCart=true;
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
     },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error');
    })
  }

  addToWishList() {
    this.cart.addToWishList(this.type,this.id).subscribe((res:any)=>{
      if(res?.status) {
        this.toastr.success(res?.message ,'success');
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
        this.toastr.error(res?.errors[0],'error');
      }
    },(err:any)=>{
      if(err?.error?.errors) {
        this.toastr.error(err?.error?.errors[0],'error'); 
      }else {
        // this.toastr.error(err?.error?.message,'error'); 
        if(err?.error?.message=="Unauthenticated.") {
          this.modalRef = this.modalService.show(UnauthWishlistComponent, {class:'modal-md modal-dialog-centered'});
        } 
      }
    })
  }
}
