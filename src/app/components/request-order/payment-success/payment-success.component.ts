import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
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
  respMessage!:any;
  type:any;
  status!:boolean;
  service_id:any;
  shipment_type:any;
  public modalRef?: BsModalRef;
  constructor(public modalService: BsModalService ,public route:ActivatedRoute , public router:Router , private public_service:PublicService) {
    // this.route.queryParams.subscribe((params:any) => {
    //   // console.log("params",params)
    //     if(params['respMessage']) {
    //      this.respMessage = params['respMessage']
    //     }else {
    //      this.router.navigate(['/orders']);
    //     }

    //     if(params['type']=='hard') {
    //       this.type='hard'
    //       this.shipment_type=params['shipment_type']
    //     }else {
    //       this.type='soft'
    //       this.service_id=params['service_id']
    //     }
    //   })
    console.log("respMessage respMessage respMessage")
  }
  ngOnInit(): void {
    // sessionStorage.setItem('status','0')
    // switch(this.respMessage) {
    //   case 'Successful' : {
    //     this.status=true ;
    //     sessionStorage.removeItem('gift')
    //     sessionStorage.removeItem('card')
    //     sessionStorage.removeItem('promo_code')
  
    //     localStorage.removeItem('checkout_hard_form')
    //     localStorage.removeItem('checkout_soft_form')

    //     sessionStorage.removeItem("soft_list_names")
    //     sessionStorage.removeItem("soft_list_ids")
    //     sessionStorage.removeItem("soft_list_prices")

    //     sessionStorage.removeItem('cart_count')
    //     this.public_service.setCartNotificationRefresh(0)
     
    //     break ;
    //   };
    //   case 'Rejected' : {
    //     this.status=false;
    //     this.public_service.setCartNotificationRefresh(sessionStorage.getItem('cart_count'))
    //     // sessionStorage.removeItem("soft_list_names")
    //     // sessionStorage.removeItem("soft_list_ids")
    //     // sessionStorage.removeItem("soft_list_prices")
    //     break ;
    //   }
    // }
  }
 
  // backToOrders(type:any) {
  //   if((localStorage.getItem('token'))) {
  //     if(type=='hard') {
  //       this.router.navigate(['/',this.shipment_type])
  //     }
  //     else {
  //       this.router.navigate(['/instant'], {queryParams: { 'id': this.service_id}})
  //     }
  //   }
  //   else {
  //     let initialState :any;
  //     if(this.type=='soft') {
  //       initialState = {
  //         data: this.service_id,
  //       };
  //     }
  //     else {
  //       initialState = { 
  //         data:this.shipment_type,
  //       };   
  //     }
  //     this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState, class: 'modal-md modal-dialog-centered'});
  //   }
  // } 
}
