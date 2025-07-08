import { Component, EventEmitter, Input,  OnInit, Output } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import {  Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CartService } from '../../services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { PublicService } from '../../services/public.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UnauthWishlistComponent } from '../unauth-wishlist/unauth-wishlist.component';
import { LazyBackgroundDirective } from '../../directives/lazy-background.directive';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { StopParentOndragDirective } from '../../directives/stop-parent-ondrag.directive';
 
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import { NewWishlistFolderComponent } from '../../components/account/wishlist-collections/new-wishlist-folder/new-wishlist-folder.component';
import { NgxImageSwiperModule, NgxSwiperConfig } from 'ngx-image-swiper';
// import Aos from 'aos';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule ,HttpClientModule , RouterModule ,TranslateModule ,NgxImageSwiperModule,MatSnackBarModule,CarouselModule ,LazyBackgroundDirective ,StopParentOndragDirective] ,  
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
  customOptions !: OwlOptions ;
  isDragging:boolean=false

  swiperConfig: NgxSwiperConfig = {
    navigation:false,
    navigationPlacement: 'inside',
    pagination: true,
    paginationPlacement: 'outside',
    loop:true,
    keyboardNavigation:true
  };
  
  constructor(private observer:BreakpointObserver , private snackBar: MatSnackBar, public router:Router , private cart:CartService  ,public modalService: BsModalService, public service:PublicService, private toastr:ToastrService) {
    this.observer.observe([ Breakpoints.XSmall, Breakpoints.Small , Breakpoints.Medium  ]).subscribe((screenSizes: any) => {  //['(max-width:500px)']
      if (screenSizes.matches) {
        this.isDragging =true;
        this.isMobile = true;
      } else {
        this.isMobile = false;
      }
      this.customOptions  = {
        rtl:false,
        loop: false,
        rewind: false,
        mouseDrag: (this.isMobile ? false: true),
        touchDrag: (this.isMobile ? false: true),
        pullDrag: (this.isMobile ? false: true),
        // mouseDrag: true ,
        // touchDrag:  true ,
        // pullDrag: true ,
        navSpeed: 700,
        navText: ['',''],
        dots: true,
        autoHeight: true,
        autoWidth: true,
        responsive: {
          0: {
            items: 1,
          },
          600: {
            items: 1,
          },
          1000: {
            items: 1,
          }
        },
        nav: false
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
  addToWishList(collection_id:any) {
   // console.log("wishlist_collection_id",collection_id)
    if(localStorage.getItem('token')) { 
      this.cart.addToWishList(this.sent_type,this.items?.id,collection_id).subscribe((res:any)=>{
        if(res?.status) {
          this.items.in_wishlist=res?.data?.in_wishlist
          this.cart.setWishlistDeleteItem({type:this.sent_type , id:this.items?.id , in_wishlist:res?.data?.in_wishlist})
         // console.log("in_wishlist",res?.data)
          if(res?.data?.in_wishlist) {
            // this.snackBar.open('Added to Default!', 'Edit', {
            //   duration: 5000,
            //   horizontalPosition:'start',
            //   verticalPosition: 'bottom',
            // }).onAction().subscribe(() => {
              this.modalRef = this.modalService.show(NewWishlistFolderComponent, {class:'modal-md modal-dialog-centered',
                initialState: {
                  data:{type:this.sent_type ,item_id:this.items?.id , collection_id:res?.data?.collection_id}
                } 
              // });
            });
          }else {
            this.snackBar.open(res?.message,'', {
              duration: 5000,
              horizontalPosition:'start',
              verticalPosition: 'bottom',
            })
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

  viewStoreDetails(type:any,id:any) {
    this.router.navigate(['/store',type,id]).then(()=>{
      window.scrollTo({
        top:  0,
        behavior: 'smooth',
      }) ;
    })
  }

  viewItemsDetails(event:MouseEvent ,item_id:any) {
     if (this.isDragging ) {
       event.preventDefault(); 
     }
     else { 
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ; 
   // console.log("sent_type",this.sent_type)

    this.router.navigate(['/'+`${this.sent_type}`,item_id])
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
     };
    }
   this.isDragging=false
  } 
 
 @Output() disableParentSlide = new EventEmitter<boolean>();

 pauseParentCarousel() {
  if(!this.isMobile) {
    this.disableParentSlide.emit(true);
  } 
  else {
    this.isDragging=true ;
    this.disableParentSlide.emit(true);
  }
 
 }

 resumeParentCarousel() {
  if(!this.isMobile) {
   this.disableParentSlide.emit(false);
  }
  else {
    this.isDragging=true ;
    this.disableParentSlide.emit(true);
  }
 }
 
 onDragDetected(isDragging: boolean) {
  // console.log("isDragging",isDragging)
  this.isDragging=isDragging
 }
 
}
