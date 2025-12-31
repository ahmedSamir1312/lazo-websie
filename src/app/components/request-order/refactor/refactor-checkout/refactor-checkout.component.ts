import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild, ViewEncapsulation ,ChangeDetectorRef} from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { OwlButtonsDirective } from '../../../../directives/owl-buttons.directive';
import { CartService } from '../../../../services/cart.service';
import { DetailsService } from '../../../../services/details.service';
import { OrdersService } from '../../../../services/orders.service';
import { PublicService } from '../../../../services/public.service';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';
 
import { UnauthWishlistComponent } from '../../../../shared/unauth-wishlist/unauth-wishlist.component';
import { CheckoutStepsComponent } from '../checkout-steps/checkout-steps.component';
 
import { HardCheckoutFormComponent } from '../hard-checkout-form/hard-checkout-form.component';
import { HyperPayPaymentComponent } from '../hyper-pay-payment/hyper-pay-payment.component';
import { PaymentOptionsComponent } from '../payment-options/payment-options.component';
import { RefactorCheckoutCartComponent } from '../refactor-checkout-cart/refactor-checkout-cart.component';
import { SoftCheckoutFormComponent } from '../soft-checkout-form/soft-checkout-form.component';

@Component({
  selector: 'app-refactor-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, FormsModule, ReactiveFormsModule, PaymentOptionsComponent, SoftCheckoutFormComponent, HardCheckoutFormComponent, RefactorCheckoutCartComponent, CheckoutStepsComponent, MatStepperModule, CarouselModule, NgSelectModule, MatDatepickerModule, MatFormFieldModule, MatNativeDateModule, MatInputModule ,OwlButtonsDirective, MatSlideToggleModule],
  templateUrl: './refactor-checkout.component.html',
  styleUrl: './refactor-checkout.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RefactorCheckoutComponent implements OnInit {
    // public instant_show:boolean=false ; // for soft order
    // public is_ready_made:boolean=false ; // for hard order read_made cart 
    // submitted:boolean=false;
    // soft_submitted:boolean=false;
    //  is_empty=false;
  
   public type:any = this.route.snapshot.params['type'];
  
  //  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild('stepper', { static: false }) stepper!: MatStepper;
  // navText: ['<img src="https://d1ycj7j4cqq4r8.cloudfront.net/20bd4ea61b53e89f4d8c6531d59f19ab.svg" />','<img src="https://d1ycj7j4cqq4r8.cloudfront.net/bbb447994b253bea1bb81b002e3413b2.svg" />'],
  giftOptions!: OwlOptions ;
  
  form!:FormGroup ;

  order_types:any=['self_order','receiver_order'];
  show_time_range:boolean=false ;

  gifts:any=[];
  cards:any=[];
  selected_gift:any;    
  selected_card:any;
  cardShow:boolean=false ;

  public modalRef?: BsModalRef;
  counter:number=0;
  lang:any='en';
  ////////show soft service details///////////

  public details:any;
  public soft_service_id!:any;
  public service_lists_ids:any

  ////////show soft service details///////////
  form_status:boolean=false ;
  
  public soft_cart_output_form:any ; //to save form in any change in soft check out component
  public hard_cart_output_form:any ; //to save form in any change in hard check out component

  hard_storage:any={} ; // to save hard form from local storage incase order fail
  soft_storage:any={} // to save soft form from local storage incase order fail

  constructor( private cdr:ChangeDetectorRef, private translate:TranslateService, private route:ActivatedRoute,private router:Router ,public refactor_service:RefactorCheckoutService,private public_service:PublicService , private service_details:DetailsService,private order_service:OrdersService,private formBuilder:FormBuilder ,private cart:CartService ,public modalService: BsModalService ,private toastr:ToastrService) {
    // this.public_service.getLanguage().subscribe((lang:any)=>{ 
    //   // console.log("langlanglang",lang)
    //   if(lang) {
    //     this.lang=lang;
    //     this.giftOptions.rtl = (this.lang=='en') ? false : true  ;
    //   }
    //   else {
    //     this.giftOptions.rtl =false;
    //   }
    
   // })
    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        this.lang= lang 
        this.giftOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
            },
            740: {
              items: 4,
              stagePadding: 50 
           
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }
      else if(sessionStorage.getItem('lang')) {
       this.lang= sessionStorage.getItem('lang');
        this.giftOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
          
            },
            740: {
              items: 4,
              stagePadding: 50 
          
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }else{
        this.lang= this.translate.getBrowserLang() || 'en';
        this.giftOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
          
            },
            740: {
              items: 4,
              stagePadding: 50 
          
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }
 
    })
    this.refactor_service.setFormValidation(true)
    this.selected_gift=JSON.parse(sessionStorage.getItem('gift')|| '{}');
    this.selected_card=JSON.parse(sessionStorage.getItem('card')|| '{}');
    
    this.form = this.formBuilder.group({
      payment_method:null,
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
    
    this.giftBoxs(); 
    this.giftCards();
    
    this.cart.getRefreshGift().subscribe((res:any)=>{
      if(res.is_deleted==true) {
        Object.entries(res).forEach((item:any)=>{
          switch(item[0]){
            case 'gift' : {
                if(Object.keys(item[1]).length==0) {
                  this.gifts.filter((gift:any) => {
                    gift.selected=false
                  });
                  this.selected_gift = {}
                  this.f['hard_cart'].patchValue({
                    gift_box_id:null
                  })
                }
              break ;
            };
            case 'card' : {
              if(Object.keys(item[1]).length==0) {
                this.cards.filter((card:any) => {
                    card.selected=false
                });
                this.selected_card = {}
                this.f['hard_cart'].patchValue({
                  gift_card_id:null
                })
              }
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
          this.router.navigate(['/cart'])
        }
      }
    })
    
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{ //soft service lists
      if(res){
        this.service_lists_ids=res?.list 
      }
    })

    this.soft_storage=JSON.parse(localStorage.getItem('checkout_soft_form')||'{}')
    if(Object.keys(this.soft_storage).length!=0) {
      this.soft_cart_output_form=this.soft_storage
      this.form.patchValue({
        payment_method:null,
        promocode:this.soft_storage?.promocode || null
      })

      this.f['soft_cart'].patchValue({ 
        service_id :this.soft_storage?.service_id || null ,
        service_quantity :this.soft_storage?.service_quantity || null ,
        service_selected_list_ids : this.soft_storage?.service_selected_list_ids || null , 
        service_selected_list_items_ids : this.soft_storage?.service_selected_list_items_ids || null , 
      })
    }
      
    this.hard_storage=JSON.parse(localStorage.getItem('checkout_hard_form')||'{}')
    if(Object.keys(this.hard_storage).length!=0) {
      this.hard_cart_output_form=this.hard_storage
      this.form.patchValue({
        payment_method:null,
        promocode:this.hard_storage?.promocode || null
      })

      this.f['hard_cart'].patchValue({
        gift_box_id:this.hard_storage?.gift_box_id || null , 
        gift_card_id:this.hard_storage?.gift_card_id || null  , 
      })
    }
      
    this.order_service.getdeleteRefresh().subscribe((res:any)=>{ //to handel case of delete all cart items
      if(res=='delete'){
        this.router.navigate(['/cart'])
      }
    })
  }
    
  getSoftForm(event:any){
    this.soft_cart_output_form=event.form
    this.form_status=event.status
    // console.log("getSoftForm",event.form)
  }

  gethardForm(event:any){
    this.hard_cart_output_form=event.form
    this.form_status=event.status
    //console.log("gethardForm",event)
  }
  
  ngOnInit(): void {
  }

  stepprt_ready:boolean=false;
  ngAfterViewInit() {
      this.stepprt_ready = true;
  this.cdr.detectChanges();
  
  // تحميل البيانات من الـ Storage أولاً
  this.loadDataFromStorage();
  
  if(this.type == 'instant' && this.soft_service_id) {  
    this.getServiceDetails(this.soft_service_id);
    sessionStorage.removeItem('gift');
    sessionStorage.removeItem('card');
    this.cart.setRefreshGift({is_deleted: true, gift: {}, card: {}});
  } 
  else if (this.type == 'ready_made') { 
    sessionStorage.removeItem('gift');
    sessionStorage.removeItem('card');
    this.cart.setRefreshGift({is_deleted: true, gift: {}, card: {}});
  }
     
    if(!localStorage.getItem('token')) {
      let initialState:any ;

      switch(this.type){
        case 'ready_made': {
          initialState = {
            data: 'ready_made',
          };
          break;
        }
        
        case 'unready_made': {
          initialState = {
            data: 'unready_made',
          };
          break;
        }

        case 'instant': {
          initialState = {
            data: this.soft_service_id,
          };
          break;
        }
      }

      this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState , backdrop:'static', keyboard : false ,class: 'modal-md modal-dialog-centered'});
    }

    this.stepprt_ready =true;
    this.cdr.detectChanges();
    
  }


  loadDataFromStorage() {
  // تحميل بيانات soft lists من sessionStorage
  const softListIds = sessionStorage.getItem("soft_list_ids");
  if (softListIds && softListIds !== 'null' && softListIds !== 'undefined') {
    try {
      this.service_lists_ids = JSON.parse(softListIds);
      console.log("Loaded from sessionStorage:", this.service_lists_ids);
    } catch (e) {
      console.error("Error parsing soft_list_ids:", e);
      this.service_lists_ids = null;
    }
  }

  // تحميل بيانات soft form من localStorage
  const softStorage = localStorage.getItem('checkout_soft_form');
  if (softStorage && softStorage !== 'null' && softStorage !== 'undefined') {
    try {
      this.soft_storage = JSON.parse(softStorage);
      if (Object.keys(this.soft_storage).length != 0) {
        this.soft_cart_output_form = this.soft_storage;
        
        // تحديث الفورم بالبيانات المحفوظة
        this.form.patchValue({
          payment_method: null,
          promocode: this.soft_storage?.promocode || null
        });

        this.f['soft_cart'].patchValue({ 
          service_id: this.soft_storage?.service_id || null,
          service_quantity: this.soft_storage?.service_quantity || null,
          service_selected_list_ids: this.soft_storage?.service_selected_list_ids || null, 
          service_selected_list_items_ids: this.soft_storage?.service_selected_list_items_ids || null, 
        });
      }
    } catch (e) {
      console.error("Error parsing checkout_soft_form:", e);
    }
  }
}

  getServiceDetails(id:any){
    this.service_details.serviceDetails(id).subscribe((res:any)=>{
      this.details = res?.data ;
      // console.log("details",res?.data)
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
    console.log(":this.selected_gift", this.selected_gift)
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
  
  // slideStepper(event:any,stepper:MatStepper) {
  //   let send_form :any;
  //   this.refactor_service.setPaymentStatus(false);
  //   //console.log("slideStepper" ,event ,this.form_status)
  //   this.form.patchValue({
  //     promocode:(event?.code) ? event.code :null, 
  //   })

  //   if((localStorage.getItem('token'))) {

  //     if((!(event?.delete) && event?.type==this.type && this.type=="unready_made")) { // && stepper.selectedIndex==0
  //       this.counter++ ;
  //     }
  //     else if((event?.delete) && (event?.type!=this.type)) {
  //       this.router.navigate([`${event?.type}`])
  //     }
  //     else if((event?.delete) && (event?.type==this.type)) {
  //       return ;
  //     }
      
  //     switch(this.type){

  //       case 'ready_made': {
          
  //         if(!event?.type) {
  //           return ;
  //         }
  //         delete this.hard_cart_output_form['gift_box_id'];
  //         delete this.hard_cart_output_form['intl_phone'];
  //         send_form = {
  //           promocode:this.form.value.promocode,
  //           payment_method:this.form.value.payment_method,
  //           ...this.hard_cart_output_form
  //         }
          
  //         if((this.form_status==false && (Object.keys(this.hard_storage).length==0))) {
  //           this.refactor_service.setFormValidation(this.form_status)
  //         }
  //         else {
  //           if(this.refactor_service.stop_someone_case_order()==true){ 
  //             this.order_service.makeOrder(send_form).subscribe((res:any)=>{
  //               this.refactor_service.setPaymentStatus(true);
  //               console.log("type====>ready-made" ,  res.data.checkout_id , res ) 
  //               localStorage.setItem('checkout_hard_form',JSON.stringify(send_form))
  //               // window.location.href = res?.data?.payment_link;
  //               sessionStorage.setItem('checkoutId', res.data.checkout_id);
  //               // this.router.navigate(['/hyper-pay'], { 
  //               //   queryParams: { checkoutId: res.data.checkout_id } 
  //               // });
  //             },(err:any)=>{
  //               this.toastr.error(err?.error?.errors[0],'Error')
  //             })
  //           }else{
  //             this.toastr.error('You have to choose address from map','error')
  //           }
  //         }
  //         break;
  //       }
        
  //       case 'unready_made': {
      
  //         if(this.counter==1&& stepper.selectedIndex==0){  
  //           stepper.next();
  //         }
  //         else if(this.counter>1&& stepper.selectedIndex==1){
  //           delete this.hard_cart_output_form['intl_phone'];
  //           send_form = {
  //             promocode:this.form.value.promocode,
  //             payment_method:this.form.value.payment_method,
  //             ...this.form.value.hard_cart,
  //             ...this.hard_cart_output_form
  //           }

  //           if(this.form_status==false && (Object.keys(this.hard_storage).length==0)){
  //             this.refactor_service.setFormValidation(this.form_status)
  //           }
  //           else {
  //             if(this.refactor_service.stop_someone_case_order()==true){ 
  //               this.order_service.makeOrder(send_form).subscribe((res:any)=>{
  //                 this.refactor_service.setPaymentStatus(true);
  //                 console.log("type====>unready-made",  res.data.checkout_id,res)
  //                 localStorage.setItem('checkout_hard_form',JSON.stringify(send_form))
  //                 // window.location.href = res?.data?.payment_link;
  //                 sessionStorage.setItem('checkoutId', res.data.checkout_id);
  //                 // this.router.navigate(['/hyper-pay'], { 
  //                 //   queryParams: { checkoutId: res.data.checkout_id } 
  //                 // });
  //               },(err:any)=>{
  //                 this.toastr.error(err?.error?.errors[0],'Error')
  //               })
  //             }
  //             else {
  //              this.toastr.error('You have to choose address from map','error')
  //             }
  //           }
  //         } 
  //         break;
  //       }

  //       case 'instant': {
          
  //         delete this.soft_cart_output_form['intl_phone'];
  //          send_form = {
  //           promocode:this.form.value.promocode,
  //           payment_method:this.form.value.payment_method,
  //           ...this.form.value.soft_cart,
  //           ...this.soft_cart_output_form,
  //          is_outside_delivery: this.service_details.service_in_out().type
  //         }

  //         // console.log("service_details",this.service_details.service_in_out() )
  //         this.refactor_service.setFormValidation(this.form_status)
  //         //console.log("type====>instant",form)
  //         this.order_service.instantOrder(send_form).subscribe((res:any)=>{
  //           this.refactor_service.setPaymentStatus(true);
  //           localStorage.setItem('checkout_soft_form',JSON.stringify(send_form))
  //             // sessionStorage.removeItem("soft_list_names")
  //             // sessionStorage.removeItem("soft_list_ids")
  //             // sessionStorage.removeItem("soft_list_prices")
  //             // sessionStorage.setItem('status','0')
  //             console.log("instantOrder",res)
  //            // window.location.href = res?.data?.payment_link;
  //            sessionStorage.setItem('checkoutId', res.data.checkout_id);
  //           //  this.router.navigate(['/hyper-pay'], { 
  //           //   queryParams: { checkoutId: res.data.checkout_id } 
  //           //  });
            
  //           },(err:any)=>{
  //           this.toastr.error(err.error.errors[0],'Error')
  //         })
  //         break;
  //       }
  //     }
  //   }
  //   else {
  //     let initialState:any ;

  //     switch(this.type){
  //       case 'ready_made': {
  //         initialState = {
  //           data: 'ready_made',
  //         };
  //         break;
  //       }
        
  //       case 'unready_made': {
  //         initialState = {
  //           data: 'unready_made',
  //         };
  //         break;
  //       }

  //       case 'instant': {
  //         initialState = {
  //           data: this.soft_service_id,
  //         };
  //         break;
  //       }
  //     }

  //     this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState , backdrop:'static', keyboard : false ,class: 'modal-md modal-dialog-centered'});
  //   }
  // }
  getPaymentMethod(event:any) {
    this.form.patchValue({
      payment_method:event.payment_method
    })
  }
  slideStepper(event: any, stepper: MatStepper) {
    let send_form: any;
 
    this.refactor_service.setPaymentStatus(false);
  
    // ✅ تحديث الكود لو فيه كود جديد من الـ event
    this.form.patchValue({
      promocode: event?.code || null,
    });
  
    // ✅ لو المستخدم مش عامل تسجيل دخول
    if (!localStorage.getItem('token')) {
      this.handleUnauthorized();
      return;
    }
  
    // ✅ من هنا دخلنا في حالة الـ token موجود
    if (!(event?.delete) && event?.type == this.type && this.type === 'unready_made') {
      this.counter++;
    } 
    else if ((event?.delete) && (event?.type != this.type)) {
      this.router.navigate([`${event?.type}`]);
      return;
    } 
    else if ((event?.delete) && (event?.type == this.type)) {
      return;
    }
  
    // ==============================
    // 🎯 MAIN SWITCH لكل نوع
    // ==============================
    switch (this.type) {
  
      // ====================================================
      // 🟩 READY MADE (2 steps → send request at last)
      // ====================================================
      case 'ready_made': {
        if (!event?.type) return;
  
        delete this.hard_cart_output_form['gift_box_id'];
        delete this.hard_cart_output_form['intl_phone'];
  
        send_form = {
          promocode: this.form.value.promocode,
          payment_method: this.form.value.payment_method,
          ...this.hard_cart_output_form,
        };
  
        if (!this.validateBeforeSend('hard')) return;
  
        if (stepper.selectedIndex < 1) {
          stepper.next();
        } else {
           this.makeHardOrder(send_form, 'ready_made');
        }
        break;
      }
  
      // ====================================================
      // 🟦 UNREADY MADE (3 steps → send request at last)
      // ====================================================
      case 'unready_made': {
       // console.log("Stepper index:", stepper.selectedIndex);
        let send_form: any = {};
      
        // الخطوة الأولى
        if (stepper.selectedIndex == 0) {
          stepper.next();
          return;
        }
      
        // الخطوة الثانية
        if (stepper.selectedIndex == 1) {
          if (this.hard_cart_output_form && this.hard_cart_output_form['intl_phone']) {
            delete this.hard_cart_output_form['intl_phone'];
          }
      
         // console.log("step 2", { ...this.form.value.hard_cart, ...this.hard_cart_output_form});
  
          if (!this.validateBeforeSend('hard')) return;
          stepper.next();
          return;
        }
      
        // الخطوة الثالثة أو أكثر
        if (stepper.selectedIndex >= 2) {
          send_form = {
            promocode: this.form.value.promocode,
            payment_method: this.form.value.payment_method,
            ...this.form.value.hard_cart,
            ...this.hard_cart_output_form,
          };
          if (!this.validateBeforeSend('hard')) return;
         // console.log("step 3" ,send_form);
          this.makeHardOrder(send_form, 'unready_made');
        }
      
        break;
      }
      
   
      case 'instant': {

  // حذف أي حقول مش لازمة
  delete this.soft_cart_output_form['intl_phone'];

  // 🔥 ضمان إن soft list IDs دايماً موجودة في send_form
  send_form = {
    promocode: this.form.value.promocode,
    payment_method: this.form.value.payment_method,
    ...this.form.value.soft_cart,

    // هنا أهم تعديل :
    service_selected_list_ids:
      this.soft_cart_output_form?.service_selected_list_ids ||
      this.form.value.soft_cart.service_selected_list_ids ||
      this.service_lists_ids || 
      [],

    service_selected_list_items_ids:
      this.soft_cart_output_form?.service_selected_list_items_ids ||
      this.form.value.soft_cart.service_selected_list_items_ids ||
      [],

    ...this.soft_cart_output_form,

    is_outside_delivery: this.service_details.service_in_out().type,
  };

  console.log("Instant final send_form:", send_form);

  this.refactor_service.setFormValidation(this.form_status);

  if (!this.validateBeforeSend('soft')) return;

  // الخطوة الأولى → روح للبعدها
  if (stepper.selectedIndex < 1) {
    stepper.next();
  } 
  // الخطوة الثانية → اعمل الطلب
  else {
    this.makeSoftOrder(send_form, 'instant');
  }

  break;
}

    }
  }

  // ✅ تحقق من الفورم والعنوان قبل الإرسال
  validateBeforeSend(type:any): boolean {
   // console.log("validateBeforeSend",this.form_status  , Object.keys(this.soft_storage).length  , type )
    if (!this.form_status && Object.keys(this.hard_storage).length == 0 && type=='hard') {
      this.refactor_service.setFormValidation(this.form_status);
      return false;
    }
    if (!this.form_status && Object.keys(this.soft_storage).length == 0 && type=='soft') {
      this.refactor_service.setFormValidation(this.form_status);
      return false;
    }

    // if (!this.refactor_service.stop_someone_case_order()) {
    //   this.toastr.error('You have to choose address from map', 'error');
    //   return false;
    // }

    return true;
  } 
  
  // ✅ طلب للـ hard services (ready_made / unready_made)
  makeHardOrder(send_form: any, type: string) {
    this.order_service.makeOrder(send_form).subscribe({
      next: (res: any) => {
        this.refactor_service.setPaymentStatus(true);
        //console.log(`✅ type => ${type}`, res.data.checkout_id, res);
        localStorage.setItem('checkout_hard_form', JSON.stringify(send_form));
        sessionStorage.setItem('checkoutId', res.data.checkout_id);
        const initialState :any= {
          data:{checkout_id:res.data.checkout_id , paymentMethod:this.form.value.payment_method}
        };
        this.modalRef = this.modalService.show(HyperPayPaymentComponent, {initialState,class:'modal-lg modal-dialog-centered'});
      },
      error: (err: any) => {
        this.toastr.error(err?.error?.errors?.[0], 'Error');
      },
    });
  }

  // ✅ طلب للـ soft services (instant)
  makeSoftOrder(send_form: any, type: string) {
    this.order_service.instantOrder(send_form).subscribe({
      next: (res: any) => {
        this.refactor_service.setPaymentStatus(true);
        localStorage.setItem('checkout_soft_form', JSON.stringify(send_form));
        sessionStorage.setItem('checkoutId', res.data.checkout_id);
       // console.log(`✅ ${type} order success`, res);
        const initialState :any= {
          data:{checkout_id:res.data.checkout_id , paymentMethod:this.form.value.payment_method}
        };
        this.modalRef = this.modalService.show(HyperPayPaymentComponent, {initialState,class:'modal-lg modal-dialog-centered'});
      },
      error: (err: any) => {
        this.toastr.error(err?.error?.errors?.[0], 'Error');
      },
    });
  }

  // ✅ لو المستخدم مش عامل تسجيل دخول
  handleUnauthorized() {
    let initialState: any;
    switch (this.type) {
      case 'ready_made':
        initialState = { data: 'ready_made' };
        break;
      case 'unready_made':
        initialState = { data: 'unready_made' };
        break;
      case 'instant':
        initialState = { data: this.soft_service_id };
        break;
    }

    this.modalRef = this.modalService.show(UnauthWishlistComponent, {
      initialState,
      backdrop: 'static',
      keyboard: false,
      class: 'modal-md modal-dialog-centered',
    });
  }

  goBack(stepper: MatStepper) {
    // لو مفيش ستيبر (احتياطي)
    if (!stepper) return;
  
    // لو إحنا مش في أول خطوة
    if (stepper.selectedIndex > 0) {
      stepper.previous();
    }
  
    // لو النوع ready_made أو instant → ملوش علاقة بعد كده
    if (this.type === 'ready_made' || this.type === 'instant') return;
  
    // لو النوع unready_made → reset بعض القيم لو رجعت لأول خطوة
    if (this.type === 'unready_made' && stepper.selectedIndex === 0) {
      this.counter = 0;
    }
  }
  
  
}
  