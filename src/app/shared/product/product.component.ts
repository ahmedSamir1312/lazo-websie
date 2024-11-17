import { Component, Input,  OnInit } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { MissingImageDirective } from '../../directives/missing-image.directive';
import {  Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CartService } from '../../services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { PublicService } from '../../services/public.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { LoginComponent } from '../../components/auth/login/login.component';
import { UnauthWishlistComponent } from '../unauth-wishlist/unauth-wishlist.component';
import { NgOptimizedImage } from '@angular/common'
import { LazyBackgroundDirective } from '../../directives/lazy-background.directive';
// import Aos from 'aos';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule ,HttpClientModule , RouterModule ,NgOptimizedImage,MissingImageDirective ,LazyBackgroundDirective , LoginComponent] ,  
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
 
export class ProductComponent implements OnInit {
  public modalRef?: BsModalRef; 
  @Input('data') data:any;
  isMobile:boolean=false ;
  items:any=[];
  type:any=''; 
  sent_type:any ;
  constructor(private observer:BreakpointObserver , public router:Router , private cart:CartService  ,public modalService: BsModalService, public service:PublicService, private toastr:ToastrService) {
    this.observer.observe(['(max-width:500px)']).subscribe((screenSizes: any) => {  
      if (screenSizes.matches) {
        this.isMobile = true;
      } else {
        this.isMobile = false;
      }
    })
  } 
  ngOnInit(): void {
    // Aos.init();  
    this.type=this.data.type;
    this.items=this.data.values;

    switch (this.type) {
      case 'products' :
      case 'product' :
      case 'best_products' : {
       this.sent_type = 'product';
        break; 
      }
      case 'services' : 
      case 'service' :
      case 'best_services' : {
        this.sent_type = 'service'
        break; 
      }
    }
   
    // this.cart.getCartDeleteItem().subscribe((res:any)=>{
    //   if(res[0]==true && this.items?.id==res[1]) {
    //     this.items.in_cart=false;
    //   }
    // })
  }
  // prepareCartItem(id:any){
  //  let form:any ;
  //  let session:any =localStorage.getItem('session_id');

  //  switch(this.sent_type) {
    
  //     case 'product' : {
  //       form = {
  //         product_id :id, 
  //         product_quantity:1,
  //         session_id:session?session:null
  //       }
  //       break ;
  //     }
      
  //     case 'service':{
  //       form = {
  //         service_id :id, 
  //         service_quantity:1,
  //         session_id:session?session:null
  //       }
  //       break ;
  //     }
  //  }
    
  //  this.addItemCart(form)
  // }

  // addItemCart(form:any) {
  //   this.cart.addItemToCart(form).subscribe((res:any)=>{
  //     if(res?.status) {
  //       if(res?.data?.session_id){
  //         localStorage.setItem("session_id",res?.data?.session_id) 
  //       }
  //       this.items.in_cart= true//res?.data?.in_cart
  //       this.toastr.success(res?.message ,'Success');
  //     }
  //     else {
  //       this.toastr.error(res?.errors[0],'Error');
  //     }
  //   },(err:any)=>{
  //     this.toastr.error(err?.error?.errors[0],'Error');
  //   })
  // }
  addToWishList() {
    if(localStorage.getItem('token')) { 
      this.cart.addToWishList(this.sent_type,this.items?.id).subscribe((res:any)=>{
        if(res?.status) {
        // console.log("wishlist repsonse",res?.data)
          this.items.in_wishlist=res?.data?.in_wishlist
          this.cart.setWishlistDeleteItem({type:this.sent_type , id:this.items?.id})
        }
        else {
          this.toastr.error(res?.errors[0],'Error');
        }
      },(err:any)=>{
        // if(err?.error?.errors) {
          this.toastr.error(err?.error?.errors[0],'Error'); 
        // }
        // else {
        //   if(err?.error?.message=="Unauthenticated.") {
        //     this.modalRef = this.modalService.show(UnauthWishlistComponent, {class:'modal-md modal-dialog-centered'});
        //   }
        // }
      })
    }
    else {
      this.modalRef = this.modalService.show(UnauthWishlistComponent, {class:'modal-md modal-dialog-centered'});
    }
  }
  viewStoreDetails(type:any,id:any) {
    this.router.navigate(['/store',type,id]).then(()=>{
      window.scrollTo({
        top:  0,
        behavior: 'smooth',
      }) ;
    })
  }
  viewItemsDetails(item_id:any) {
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ; 

    this.router.navigate(['/'+`${this.sent_type}`,item_id])
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }
 
}
