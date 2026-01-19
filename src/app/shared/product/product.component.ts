import { Component, Input,  OnInit } from '@angular/core';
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
// import { StopParentOndragDirective } from '../../directives/stop-parent-ondrag.directive';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import { NewWishlistFolderComponent } from '../../components/account/wishlist-collections/new-wishlist-folder/new-wishlist-folder.component';
import { OverflowNamesDirective } from '../../directives/overflow-names.directive';
// import Aos from 'aos';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule ,HttpClientModule , RouterModule ,TranslateModule ,MatSnackBarModule,CarouselModule ,OverflowNamesDirective ,LazyBackgroundDirective ] , //StopParentOndragDirective  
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
  // customOptions !: OwlOptions ;
  // isDragging:boolean=false;
  
  constructor(private observer:BreakpointObserver , private snackBar: MatSnackBar, public router:Router , private cart:CartService  ,public modalService: BsModalService, public service:PublicService, private toastr:ToastrService) {
    this.observer.observe([ Breakpoints.XSmall, Breakpoints.Small , Breakpoints.Medium  ]).subscribe((screenSizes: any) => {  //, Breakpoints.Medium   ['(max-width:500px)']
      if (screenSizes.matches) {
        // this.isDragging =false;
        this.isMobile = true;
      } else {
        this.isMobile = false;
      }
    })
    // this.customOptions  = {
    //   rtl:false,
    //   loop: false,
    //   rewind: false,
    //   mouseDrag: (this.isMobile ? false: true),
    //   touchDrag: (this.isMobile ? false: true),
    //   pullDrag: (this.isMobile ? false: true),
    //   // mouseDrag:true,
    //   // touchDrag: true,
    //   // pullDrag:true,
    //   navSpeed: 700,
    //   navText: ['',''],
    //   dots: true,
    //   autoHeight: true,
    //   autoWidth: true,
    //   responsive: {
    //     0: {
    //       items: 1,
    //     },
    //     600: {
    //       items: 1,
    //     },
    //     1000: {
    //       items: 1,
    //     }
    //   },
    //   nav: false
    // }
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
    
  }
  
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

  viewStoreDetails(item:any,id:any) {
    let type ;
    // "products_count": 52, 
    // "services_count": 23  
    // "providers_count": 5
    if(item?.products_count!=0 && item?.services_count!=0){ //start from product
      type=0
    }
    else if(item?.products_count==0 && item?.services_count!=0){ //start from service
      type=1
    }
    else if(item?.products_count!=0 && item?.services_count==0){//start from product
      type=0
    }
    else if(item?.products_count==0 && item?.services_count==0){//start from product
      type=2
    }
    this.router.navigate(['/store',type,id]).then(()=>{
      window.scrollTo({
        top:  0,
        behavior: 'smooth',
      }) ;
    })
  }
 

  viewItemsDetails(event: MouseEvent, item_id: any) {
    event.preventDefault();
   
    this.router.navigate(['/' + `${this.sent_type}`, item_id]).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  }

  // viewItemsDetails(event: MouseEvent, item_id: any) {
  //   event.preventDefault();
  
  //   if (!this.isDragging) {
  //     this.router.navigate(['/' + `${this.sent_type}`, item_id]).then(() => {
  //       window.scrollTo({ top: 0, behavior: 'smooth' });
  //     });
  //     this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  //   }
  
  //   this.isDragging = false;
  // }
  
   
//  @Output() disableParentSlide = new EventEmitter<boolean>();

//  pauseParentCarousel() {
//   if(!this.isMobile) {
    
//     this.disableParentSlide.emit(true);
//   } 
//   else {
//     this.isDragging=true ;
//     this.disableParentSlide.emit(true);
//   }
 
//  }

//  resumeParentCarousel() {
//   if(!this.isMobile) {
//    this.disableParentSlide.emit(false);
//   }
//   else {
//     this.isDragging=true ;
//     this.disableParentSlide.emit(true);
//   }
//  }
 
//  onDragDetected(isDragging: boolean) {
//   // console.log("isDragging",isDragging)
//   this.isDragging=isDragging
//  }
 
}