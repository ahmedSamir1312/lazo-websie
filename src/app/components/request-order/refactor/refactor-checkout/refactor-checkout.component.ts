import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../../services/cart.service';
import { DetailsService } from '../../../../services/details.service';
import { OrdersService } from '../../../../services/orders.service';
import { PublicService } from '../../../../services/public.service';
 
import { UnauthWishlistComponent } from '../../../../shared/unauth-wishlist/unauth-wishlist.component';
 
import { CheckoutStepsComponent } from '../../checkout/checkout-steps/checkout-steps.component';
import { HardCheckoutFormComponent } from '../hard-checkout-form/hard-checkout-form.component';
import { RefactorCheckoutCartComponent } from '../refactor-checkout-cart/refactor-checkout-cart.component';
import { SoftCheckoutFormComponent } from '../soft-checkout-form/soft-checkout-form.component';

 
@Component({
  selector: 'app-refactor-checkout',
  standalone: true,
  imports: [CommonModule ,RouterModule, FormsModule ,ReactiveFormsModule ,SoftCheckoutFormComponent ,HardCheckoutFormComponent ,RefactorCheckoutCartComponent ,CheckoutStepsComponent ,MatStepperModule ,CarouselModule ,NgSelectModule ,MatDatepickerModule , MatFormFieldModule ,MatNativeDateModule ,MatInputModule ,MatSlideToggleModule],
  templateUrl: './refactor-checkout.component.html',
  styleUrl: './refactor-checkout.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RefactorCheckoutComponent implements OnInit {
  public type:any = this.route.snapshot.params['type'];
   is_empty=false;
   @ViewChild('stepper') stepper!: MatStepper;
    submitted:boolean=false;
    soft_submitted:boolean=false;
    cardShow:boolean=false ;
    showMap:boolean=false;
    giftOptions: OwlOptions = {
      loop: true,
      center:false,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: true,
      margin:12,
      navSpeed: 700,
      navText: ['<img src="https://d1ycj7j4cqq4r8.cloudfront.net/20bd4ea61b53e89f4d8c6531d59f19ab.svg" />','<img src="https://d1ycj7j4cqq4r8.cloudfront.net/bbb447994b253bea1bb81b002e3413b2.svg" />'],
      dots: false,
      autoHeight: true,
      autoWidth: true,
      nav: true ,
      items:1,
      responsive: {
        0: {
          items: 2
        },
        400: {
          items: 2
        },
        550: {
          items: 3
        },
        740: {
          items: 4
        },
        940: {
          items: 4
        },
        1200: {  
          items: 6 
        },
      } 
    }
    public soft_cart_output_form:any ;
    public hard_cart_output_form:any ;

    form!:FormGroup ;
    gifts:any=[];
    cards:any=[];
    order_types:any=['self_order','receiver_order'];
    show_time_range:boolean=false ;
    selected_gift:any;    
    selected_card:any;
    public modalRef?: BsModalRef;
    counter:number=0;
    public details:any;
    public soft_service_id!:any;
    public service_lists_ids:any
    public instant_show:boolean=false ; // for soft order
    public is_ready_made:boolean=false ; // for hard order read_made cart 
    
    constructor(private route:ActivatedRoute,private router:Router,private public_service:PublicService , private service_details:DetailsService,private order_service:OrdersService,private formBuilder:FormBuilder ,private cart:CartService ,public modalService: BsModalService ,private toastr:ToastrService) {
      this.selected_gift=JSON.parse(sessionStorage.getItem('gift')|| '{}');
      this.selected_card=JSON.parse(sessionStorage.getItem('card')|| '{}');
   
      this.form = this.formBuilder.group({
        payment_method:['Credit Card'],
        promocode:[null], 
  
        hard_cart:this.formBuilder.group({ 
          gift_box_id:[null], // will be null in case of read_made 
          gift_card_id:[null],  // will be null in case of read_made 
        }),
    
        soft_cart:this.formBuilder.group({ 
          service_id : [null, Validators.required],
          service_quantity : [null, Validators.required], 
          service_selected_list_ids : [null], 
          service_selected_list_items_ids : [null], 
        })
      })
  
      this.cart.getRefreshSelectedList().subscribe((res:any)=>{ 
        // console.log("Soft Service Lists",res)
        if(res){
          this.service_lists_ids=res?.list 
        }
        
      })

      this.giftBoxs(); 
      this.giftCards();
     
      this.cart.getRefreshGift().subscribe((res:any)=>{
        console.log("getRefreshGiftgetRefreshGiftgetRefreshGiftgetRefreshGift",res)
       if(res.is_deleted==true) {
          Object.entries(res).forEach((item:any)=>{
            console.log("giftgift",item[1])
            switch(item[0]){
              case 'gift' : {
                this.gifts.filter((gift:any) => {
                  gift.selected=false
                });
                this.selected_gift = {}
                this.f['hard_cart'].patchValue({
                  gift_box_id:null
                })
                break ;
              };
              case 'card' : {
                this.cards.filter((card:any) => {
                 card.selected=false
                });
                this.selected_card = {}
                this.f['hard_cart'].patchValue({
                  gift_card_id:null
                })
                break ;
               };
             }
          })
        }
      })
  
      this.route.queryParams.subscribe((params:any) => { 
        if(params['id']){ // soft service
          this.soft_service_id=params?.id;
        }
        else {
          if(this.type=='instant'){
            this.is_empty=true
            this.router.navigate(['/cart'])
          }
          // else{
          //   this.is_empty=false
          // }
         
        }
      })
      //     let soft=JSON.parse(localStorage.getItem('checkout_soft_form')||'{}')
      //     if(Object.keys(soft).length!=0) {
           
      //       this.form.patchValue({
      //         payment_method:'Credit Card' ,
      //         promocode:soft?.promocode || null
      //       })
  
      //       // this.f['soft_cart'].patchValue({ 
      //       //   service_id :soft?.service_id || null ,
      //       //   service_quantity :soft?.service_quantity || null ,
      //       //   service_selected_list_ids : soft?.service_selected_list_ids || null , 
      //       //   service_selected_list_items_ids : soft?.service_selected_list_items_ids || null , 
      //       //   delivery_time: soft?.delivery_time || null ,
      //       //   delivery_date:soft?.delivery_date || null ,
      //       //   receiver_name:soft?.receiver_name || null ,
      //       //   receiver_phone_number:soft?.receiver_phone_number || null ,
      //       //   card_to:soft?.card_to || null , 
      //       //   card_from:soft?.card_from || null ,  
      //       //   card_message :soft?.card_message || null ,
          //  })
  
      //     }
      //  }
      //   else {
      //     this.instant_show=false;
      //     if(params['type']=="packaged") {
      //       this.is_ready_made=true
      //     }else {
      //       this.is_ready_made=false
      //     }
          
      //     let hard=JSON.parse(localStorage.getItem('checkout_hard_form')||'{}')
      //     if(Object.keys(hard).length!=0) {
  
      //       this.form.patchValue({
      //         payment_method:'Credit Card' ,
      //         promocode:hard?.promocode || null
      //       })
  
      //       // this.form.patchValue({
      //       //   gift_box_id:hard?.gift_box_id || null , 
      //       //   gift_card_id:hard?.gift_card_id || null  , 
      //       //   order_type:hard?.order_type || null  ,
      //       //   receiver_name:hard?.receiver_name || null  ,
      //       //   receiver_phone:hard?.receiver_phone || null  ,
      //       //   card_to:hard?.card_to || null  , 
      //       //   card_from:hard?.card_from || null  ,
      //       //   card_message :hard?.card_message || null  ,
      //       //   receiver_address:hard?.receiver_address || null  ,
      //       //   lat_lng:hard?.lat_lng || null  ,
      //       //   receiver_address_details:hard?.receiver_address_details || null  ,
      //       //   delivery_time:hard?.delivery_time || null  ,
      //       //   delivery_date:hard?.delivery_date || null  ,
      //       //   is_identity_secret:hard?.is_identity_secret || null  ,
      //       // })
      //     }
      //   }
      // })
  
  
      this.order_service.getdeleteRefresh().subscribe((res:any)=>{ //to handel case of delete cart items
       if(res=='delete'){
          this.is_empty=true
          this.router.navigate(['/cart'])
        }
        else  {
          this.is_empty=false;
         
        }
        console.log("After Deleteeeeee",res)
      })
    }
    
    getSoftForm(event:any){
      this.soft_cart_output_form=event
      console.log("getSoftForm",this.soft_cart_output_form)
    }

    gethardForm(event:any){
      this.hard_cart_output_form=event
      console.log("gethardForm",this.hard_cart_output_form)
    }
    
    ngOnInit(): void {
    }
  
    ngAfterViewInit() {
      
      if(this.type=='instant' && this.soft_service_id) {  
        this.getServiceDetails(this.soft_service_id)
        sessionStorage.removeItem('gift')
        sessionStorage.removeItem('card')
        this.cart.setRefreshGift({is_deleted:true,gift:{},card:{}})
      
        let selected_ids:any=sessionStorage.getItem("soft_list_ids")
        if(JSON.parse(selected_ids) && Object.keys(JSON.parse(selected_ids)).length!=0) {
          this.service_lists_ids=JSON.parse(selected_ids)
        }
      } 
      else if (this.type=='ready_made') { 
        sessionStorage.removeItem('gift')
        sessionStorage.removeItem('card')
        this.cart.setRefreshGift({is_deleted:true,gift:{},card:{}})
      }
      
    }
    getServiceDetails(id:any){
      this.service_details.serviceDetails(id).subscribe((res:any)=>{
        this.details = res?.data ;
        console.log("details",res?.data)
        this.f['soft_cart'].patchValue({
          service_id : this.details?.id,
          service_quantity :1, 
        })
      })
    }
    
    giftBoxs() {
      this.public_service.allGiftBoxs().subscribe((res:any)=>{
        this.gifts=res['data']
        if((Object.keys(this.selected_gift)).length==0) { 
          this.gifts.forEach((gift:any) => {
            gift.selected=false
          });
        }
       else if((Object.keys(this.selected_gift)).length!=0) {
           
          this.f['hard_cart'].patchValue({
            gift_box_id:this.selected_gift?.id || null
          })
    
          this.gifts.map((gift:any) => {
            if(this.selected_gift?.id==gift?.id) {
              gift.selected=true
            }else {
              gift.selected=false
            }
          });
        }
      })
    }
  
    giftCards() {
      this.cardShow=true;
      this.public_service.allGiftCards().subscribe((res:any)=>{
        this.cardShow=false;
        this.cards=res['data'];
        if((Object.keys(this.selected_card)).length==0) { 
          this.cards.forEach((card:any) => {
            card.selected=false
          });
        }
       else if((Object.keys(this.selected_card)).length!=0) {
          this.f['hard_cart'].patchValue({
            gift_card_id:this.selected_card?.id || null
          })
          
          this.cards.map((card:any) => {
           if(this.selected_card.id==card?.id) {
              card.selected=true
            }else {
              card.selected=false
            }
          });
        } 
      },(err:any)=>{
        this.cardShow=false;
      })
    }
   
    getGiftBox(event:any) {
      this.f['hard_cart'].patchValue({
        gift_box_id: event.gifts?.id
      })
  
      this.gifts.map((gift:any) => {
        if(event.gifts?.id==gift?.id) {
          gift.selected=true
        }else {
          gift.selected=false
        }
      });
  
      this.selected_gift = event.gifts
      sessionStorage.setItem('gift',JSON.stringify(event.gifts))
      this.cart.setRefreshGift({is_deleted:false,gift:this.selected_gift ,card:this.selected_card})
    }
  
    getGiftCard(event:any) {
      this.f['hard_cart'].patchValue({
        gift_card_id: event.cards?.id
      })
   
      this.cards.map((card:any) => {
        if(event.cards?.id==card?.id) {
          card.selected=true
        }else {
          card.selected=false
        }
      });
   
      this.selected_card=event.cards
      sessionStorage.setItem('card',JSON.stringify(event.cards))
      this.cart.setRefreshGift({is_deleted:false,gift:this.selected_gift ,card:this.selected_card})
    }
    
    get f():any {return this.form.controls}
   
    
    slideStepper(event:any,stepper:MatStepper) {
      let form :any;
      console.log((!(event?.delete) && event?.type==this.type && this.type=="unready_made" && stepper.selectedIndex==0))
      console.log(( (event?.delete) , event?.type==this.type , this.type=="unready_made", stepper.selectedIndex==0))
      this.form.patchValue({
        promocode:(event?.code) ? event.code :null, 
      })
      if(!(event?.delete) && event?.type==this.type && this.type=="unready_made" && stepper.selectedIndex==0) {
         this.counter++ ;
        // console.log("counter",this.counter , stepper?.selectedIndex)
      }
      else  {
        this.router.navigate([`${event?.type}`])
      }
      switch(this.type) {
        case 'ready_made': {
          form = {
            promocode:this.form.value.promocode,
            payment_method:this.form.value.payment_method,
            ...this.hard_cart_output_form
          }
          console.log("type====>ready-made",form)
          break;
        }
        
        case 'unready_made': {
       
          if(this.counter==1&& stepper.selectedIndex==0){ //this.counter==1&& 
            stepper.next();
          }
          else if(this.counter>=2&& stepper.selectedIndex==1){
            form = {
              promocode:this.form.value.promocode,
              payment_method:this.form.value.payment_method,
              ...this.form.value.hard_cart,
              ...this.hard_cart_output_form
            }
            console.log("type====>unready-made",form)
             localStorage.setItem('checkout_hard_form',JSON.stringify(form))
              // this.order_service.makeOrder(form).subscribe((res:any)=>{
                // this.toastr.success(res?.message,'Success')
                sessionStorage.removeItem('gift')
                sessionStorage.removeItem('card')
                sessionStorage.removeItem('promo_code')
                sessionStorage.setItem('status','0')
                // this.router.navigate(['/orders']);
              //   window.location.href = res?.data?.payment_link;
              
              // },(err:any)=>{
              //   this.toastr.error(err?.error?.errors[0],'Error')
              // })
          } 
          break;
        }
        case 'instant': {
          form = {
            promocode:this.form.value.promocode,
            payment_method:this.form.value.payment_method,
            ...this.form.value.soft_cart,
            ...this.soft_cart_output_form
          }
      

          console.log("type====>instant",form)
          localStorage.setItem('checkout_soft_form',JSON.stringify(form))
          // this.order_service.instantOrder(form).subscribe((res:any)=>{
              sessionStorage.removeItem("soft_list_names")
              sessionStorage.removeItem("soft_list_ids")
              sessionStorage.removeItem("soft_list_prices")
              sessionStorage.setItem('status','0')
            // window.location.href = res?.data?.payment_link;
            // },(err:any)=>{
            // this.toastr.error(err.error.errors[0],'Error')
            // })
          break;
        }
      }
    
      // // if((localStorage.getItem('token'))) {
      //   if(Object.keys(event).length == 0) {  //coming from side cart
      // //  if((stepper.selectedIndex == 0)&& (!this.instant_show) && (!this.is_ready_made)) {  
      //     if(event=='ready_made' && !this.is_ready_made) { // in case user remove the type query param
      //       this.router.navigate(['/checkout'], {queryParams: { 'type': 'packaged'}})
      //       this.counter=1;
      //       stepper.next();
      //     } 
      //     else if(event=='ready_made' && this.is_ready_made) { 
      //       this.counter=1;
      //       stepper.next();
      //     }
      //     else if (this.instant_show) {  
      //       this.soft_submitted=true ;
      //       if(this.f['soft_cart'].invalid){ return;}
      //       let soft_form = {
      //         ...this.form.value.soft_cart , 
      //         ...this.service_lists_ids ,
      //         payment_method:this.form.value.payment_method ,
      //         promocode : this.form.value.promocode
      //       }
      //       localStorage.setItem('checkout_soft_form',JSON.stringify(soft_form))
      //       this.order_service.instantOrder(soft_form).subscribe((res:any)=>{
      //         // sessionStorage.removeItem("soft_list_names")
      //         // sessionStorage.removeItem("soft_list_ids")
      //         // sessionStorage.removeItem("soft_list_prices")
      //         // sessionStorage.setItem('status','0')
      //       // this.router.navigate(['/orders']);
      //       window.location.href = res?.data?.payment_link;
      //       },(err:any)=>{
      //       this.toastr.error(err.error.errors[0],'Error')
      //       })
      //     }
      //     else {
      //       // if(this.is_ready_made) { this.counter++ }
      //     this.counter++; 
      //     if(this.counter!=1 && stepper?.selectedIndex==0) {
      //       stepper.next();
      //     }
          
      //     else if( this.counter>=2 && stepper?.selectedIndex==1) {
      //         //console.log("sadsdasasdsad")
      //         this.submitted=true;
            
      //         if(this.form.invalid){return;}
      //         let hard_form = {
      //           ...this.form.value.hard_cart , 
      //           payment_method:this.form.value.payment_method ,
      //           promocode : this.form.value.promocode
      //         }
      //         localStorage.setItem('checkout_hard_form',JSON.stringify(hard_form))
      //         this.order_service.makeOrder(hard_form).subscribe((res:any)=>{
      //           this.toastr.success(res?.message,'Success')
      //           // sessionStorage.removeItem('gift')
      //           // sessionStorage.removeItem('card')
      //           // sessionStorage.removeItem('promo_code')
      //           // sessionStorage.setItem('status','0')
      //           // this.router.navigate(['/orders']);
      //           window.location.href = res?.data?.payment_link;
              
      //         },(err:any)=>{
      //           this.toastr.error(err?.error?.errors[0],'Error')
      //         })
            
      //       }
            
      //     }
      //   }
      //   else { //after delete checkout item 
      //     console.log("eventeventeventevent",event)
      //     if(event.type=='unready_made') {
      //       this.counter=0
      //       this.router.navigate([], {
      //         queryParams: {
      //           'id': null,
      //           'type': null,
      //         },
      //         queryParamsHandling: 'merge'
      //       })
      //       //console.log("eventeventeventevent1111111111",event)
      //     }
      //     else if(event.type=='ready_made') {
      //       stepper.selectedIndex=1
      //       this.router.navigate([], {
      //         queryParams: {
      //           'id': null,
      //           'type': 'packaged',
      //         },
      //         queryParamsHandling: 'merge'
      //       })
      //       //console.log("eventeventeventevent2222222222",event)
      //     }
      //   }
      // // }
      // // else {
     if(!(localStorage.getItem('token'))) {
       let initialState:any ;
       if( this.instant_show==true) {
        initialState = {
          data: this.soft_service_id,
        
        };
       }
       else if (this.is_ready_made==true) {
        initialState = {
          data:'packaged',
      
        };
       }
       else {
        initialState = {
          data:'unpackaged',
        
        };
       }
        this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState , backdrop:'static', keyboard : false ,class: 'modal-md modal-dialog-centered'});
     }
    }
  }
  