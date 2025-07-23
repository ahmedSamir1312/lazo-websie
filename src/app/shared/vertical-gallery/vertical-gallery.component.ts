import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';
import { DetailsService } from '../../services/details.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UnauthWishlistComponent } from '../unauth-wishlist/unauth-wishlist.component';
import { ShowForMsPipe } from '../../pipes/show-for-ms.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../services/public.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
 
import {MatSnackBar} from '@angular/material/snack-bar';
import { NewWishlistFolderComponent } from '../../components/account/wishlist-collections/new-wishlist-folder/new-wishlist-folder.component';
// import { ResetCartComponent } from '../reset-cart/reset-cart.component';
// import { timer } from 'rxjs';
@Component({
  selector: 'vertical-gallery',
  standalone: true,
  imports: [ CarouselModule ,CommonModule ,TranslateModule, RouterModule, FormsModule ,ShowForMsPipe],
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
  public cart_item_id:any;
  public cart_item_quantity:any=0;
  isMobile:boolean=false ;
  count:any=0;
  collection_id:any=0; 
 constructor(private route:ActivatedRoute ,private router:Router ,private observer: BreakpointObserver ,  private snackBar: MatSnackBar, private cart:CartService , private toastr:ToastrService ,public public_service:PublicService,public service:DetailsService ,public modalService: BsModalService ) {
  this.observer.observe([ Breakpoints.XSmall] ).subscribe((screenSizes: any) => { //['(max-width:800px)'] // , Breakpoints.Small , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge 
    if (screenSizes.matches) { 
      if (screenSizes.breakpoints[Breakpoints.XSmall] ) { // mobile and tablet
        this.isMobile=true;
      } 
    }
    else {
      this.isMobile=false;
    }
  })
   
  this.cart.getRefreshSelectedList().subscribe((res:any)=>{
    if(Object.keys(res?.list).length!=0) {
      this.list_form=res?.list;
      //console.log("list_form",this.list_form)
    }
    else {
      this.list_form={};
    }

    if(res?.id==this.id) {
      if(res?.quantity) {
        //console.log("done done done ")
        this.cart_status=true
        this.cart_item_quantity=res?.quantity
      }
      else if (res?.cart_item_id){
        this.cart_status=false
        this.addedToCart =0
      }
     
      if(res?.btn_status){
        this.addedToCart =1
      }
      else {
        this.addedToCart = (this.cart_status) ? 2 : 0
      }

     
    }
   
  })  
  
  this.public_service.getCartNotificationRefresh().subscribe((res:any)=>{
    if(res) {
      this.count=res
    }
    else {
      this.count=0
    }
  })
  
}
 product_amout :number =0
  ngOnInit(): void {
    this.productImages=this.data?.images;
    this.addedWishlist=this.data?.wishlist;
    this.cart_status =this.data?.in_cart ;
    this.addedToCart = (this.cart_status) ? 2 : 0
    this.cart_item_id=this.data?.cart_item_id ;
    this.service_type=this.data?.service_type ;
    this.product_amout =this.data?.amount ; 
    this.collection_id=this.data?.collection_id ;
    //console.log("data",this.data  )
    if(this.data.service_type&&this.data.service_type=='both') {
      this.service_type='soft_card'
    }
    this.route.queryParams.subscribe((params:any) => { 
      if( Object.keys(params).length!=0){
       this.cart_item_quantity =params['quantity']  
       this.cart_item_id =params['cart_item_id'];
       const cardType = {
        type: 'hard_card',
        price: this.data.card_price ? this.data.card_price : 0
      };
       this.service.setServiceType(cardType);
       this.service_type='hard_card'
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
      
      switch(this.type) {
        case 'product': {
          form= {
            ...this.list_form,
            cart_item_id: this.cart_item_id ,
            quantity: this.cart_item_quantity  ,
            session_id:session?session:null
          }
          this.updateItem(form)
          break ;
        }
        case 'service':{
          form= {
            ...this.list_form,
            cart_item_id: this.cart_item_id ,
            quantity: this.cart_item_quantity   ,
            session_id:session?session:null
          }

          this.updateItem(form)
          break ;
        }
      }
    }
    else {
    let city_id;
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
      if(Object.keys(selected_countries).length!=0) { 
      city_id =selected_countries?.city_id;
      }
      switch(this.type) {
        case 'product': {
          form = {
            ...this.list_form,
            product_id :this.id, 
            product_quantity:1,
            session_id:session?session:null,
            city_id:city_id,
            
          }
          this.addCart(form)
          break ;
        }
        case 'service':{
          form = {
            ...this.list_form,
            service_id :this.id, 
            service_quantity:1,
            session_id:session?session:null,
            city_id:city_id,
            is_outside_delivery:this.service.service_in_out().type ?  this.service.service_in_out().type :0
          }
          this.addCart(form)
          break ;
        }
      }
    }
 
  }
  
  //addItem(form:any) {
    // const cart_city_id=localStorage.getItem('cart_city_id')
   
    //   if(cart_city_id && (cart_city_id != selected_countries?.city_id)) {
    //     this.modalRef = this.modalService.show(ResetCartComponent, {class:'modal-md modal-dialog-centered'})
    //     timer(1000).subscribe(()=> { 
    //       this.modalRef?.content?.resetCartEvent.subscribe((res:any)=>{
    //         if(res==true) {
    //            this.addCart(form ,selected_countries?.city_id)
    //         }
    //         else {
    //           timer(300).subscribe(()=>{
    //             this.router.navigate(['/'])
    //           })
    //         }
    //       })
    //     })
    //   }
    //   else {
        //add item
        // this.addCart(form ,selected_countries?.city_id)
      // }
    // }
  //}

  addCart(form:any) {
    this.cart.addItemToCart(form).subscribe((res:any)=>{
      if(res?.status) {
        // localStorage.setItem('cart_city_id',city)
        this.count=Number(this.count)+1;
        sessionStorage.setItem('cart_count',this.count)
        this.public_service.setCartNotificationRefresh(this.count)
        this.addedToCart =1;
        this.cart.setRefreshSelectedList({list:{ product_selected_list_ids :form?.product_selected_list_ids , product_selected_list_items_ids : form?.product_selected_list_items_ids} , in_cart:true , btn_status:1 ,id:this.id})
    
        if(res?.data?.session_id){
          localStorage.setItem("session_id",res?.data?.session_id) 
        }

        //this.toastr.success(res?.message ,'Success');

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
    if(res?.status) {
      this.addedToCart =3
       
      if(res?.data?.session_id){
          localStorage.setItem("session_id",res?.data?.session_id) 
      }
      //  this.toastr.success(res?.message ,'Success');
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
     },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error');
    })
  }

  addToWishList() {
    if(localStorage.getItem('token')) {
      this.cart.addToWishList(this.type,this.id,(this.addedWishlist == false ) ? (null) :(this.collection_id)).subscribe((res:any)=>{
        if(res?.status) {
          switch (this.type) {
            case 'product' : {
              this.service.productDetails(this.id).subscribe((res:any)=>{
                 this.addedWishlist=res?.data?.in_wishlist;
                 //  console.log("res",res)
                 if(res?.data?.in_wishlist) {
                  // this.snackBar.open('Added to Default!', 'Edit', {
                  //   duration: 3000,
                  //   horizontalPosition:'start', 
                  //   verticalPosition: 'bottom',
                  // }).onAction().subscribe(() => {
                    // this.modalRef = this.modalService.show(NewWishlistFolderComponent, {class:'modal-md modal-dialog-centered'});
                    this.modalRef = this.modalService.show(NewWishlistFolderComponent, {class:'modal-md modal-dialog-centered',
                      initialState: {
                        data:{type:'product' ,item_id:this.id  , collection_id:this.collection_id }    
                      } 
                    });
                  // });
                }
              }) 
              break; 
            }
            case 'service' : {
               this.service.serviceDetails(this.id).subscribe((res:any)=>{
                this.addedWishlist=res?.data?.in_wishlist;
                if(res?.data?.in_wishlist) {
                  // this.snackBar.open('Added to Default!', 'Edit', {
                  //   duration: 3000,
                  //   horizontalPosition:'start',
                  //   verticalPosition: 'bottom',
                  // }).onAction().subscribe(() => {
                    this.modalRef = this.modalService.show(NewWishlistFolderComponent, {class:'modal-md modal-dialog-centered',
                      initialState: {
                        data:{type:'service'  ,item_id:this.id  , collection_id:this.collection_id}
                      } 
                    });
                  // });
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
  
  softServiceInstantOrder(){
    if((localStorage.getItem('token'))) {
    // this.router.navigate(['/checkout'], {queryParams: { 'id': this.id}})
     this.router.navigate(['/instant'], {queryParams: { 'id': this.id}})
    }
    else {
      const initialState = {
        data: this.id,
       // id:this.id
      };
      this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState, class: 'modal-md modal-dialog-centered'});
    }
  }
}
