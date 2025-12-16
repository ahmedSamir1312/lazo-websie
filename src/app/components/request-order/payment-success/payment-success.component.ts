import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { OrdersService } from '../../../services/orders.service';
import { PublicService } from '../../../services/public.service';
import { UnauthWishlistComponent } from '../../../shared/unauth-wishlist/unauth-wishlist.component';

@Component({
  selector: 'payment-success',
  standalone: true,
  imports: [CommonModule,TranslateModule, RouterModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.scss'
})
export class PaymentSuccessComponent implements OnInit {
  checkoutId!:any;
  respMessage:any = 'success';
  type:any;
  status:boolean=true;
  service_id:any;
  shipment_type:any;
  public modalRef?: BsModalRef;
  constructor(public modalService: BsModalService ,public route:ActivatedRoute , public router:Router , private public_service:PublicService, private service:OrdersService) {
    this.route.queryParams.subscribe((params:any) => {
      // console.log("params",params)
        if(params['id']) {
         this.checkoutId = params['id']
        }
        this.service.confirmPayment(this.checkoutId).subscribe((res:any)=>{ 
          console.log(res?.data , res?.data?.status)
          this.respMessage = res?.data?.status;
          this.type = res?.data?.type || null;
          this.service_id= res?.data?.service_id || null;
          this.shipment_type =res?.data?.shipment_type || null;
           sessionStorage.setItem('cart_count',res?.data?.cart_items_count)
          this.public_service.setCartNotificationRefresh(res?.data?.cart_items_count)
          console.log("checkoutId checkoutId checkoutId",this.respMessage , res?.data)
          sessionStorage.setItem('status','0')
          switch(this.respMessage) {
            case 'success': 
            case 'pending':{
              this.status=true ;
              sessionStorage.removeItem('gift')
              sessionStorage.removeItem('card')
              sessionStorage.removeItem('promo_code')
              sessionStorage.removeItem('cart_id')
              
              localStorage.removeItem('checkout_hard_form')
              localStorage.removeItem('checkout_soft_form')
      
              sessionStorage.removeItem("soft_list_names")
              sessionStorage.removeItem("soft_list_ids")
              sessionStorage.removeItem("soft_list_prices")
             
              if(this.type=='hard') { 
              sessionStorage.removeItem('cart_count')
              this.public_service.setCartNotificationRefresh(0)
              }
              break ;
            };
            case 'error':
            case 'failed': {
              this.status=false;
              this.public_service.setCartNotificationRefresh(sessionStorage.getItem('cart_count'))
              // sessionStorage.removeItem("soft_list_names")
              // sessionStorage.removeItem("soft_list_ids")
              // sessionStorage.removeItem("soft_list_prices")
              break ;
            }
          }
        })
      })
    
  }
  ngOnInit(): void {
    
    
  }
 
  backToOrders(type:any) {
    if((localStorage.getItem('token'))) {
      if(type=='hard' && this.shipment_type) {
        this.router.navigate(['/',this.shipment_type])
      }
      else if(this.service_id) { 
        this.router.navigate(['/instant'], {queryParams: { 'id': this.service_id}})
      }
    }
    else {
      let initialState :any;
      if(this.type=='soft') {
        initialState = {
          data: this.service_id,
        };
      }
      else {
        initialState = { 
          data:this.shipment_type,
        };   
      }
      this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState, class: 'modal-md modal-dialog-centered'});
    }
  } 
}
