import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UnauthWishlistComponent } from '../../../shared/unauth-wishlist/unauth-wishlist.component';

@Component({
  selector: 'payment-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.scss'
})
export class PaymentSuccessComponent implements OnInit{
  respMessage!:any;
  type:any;
  status!:boolean;
  service_id:any;
  shipment_type:any;
  public modalRef?: BsModalRef;
  constructor(public modalService: BsModalService ,public route:ActivatedRoute , public router:Router ) {
    this.route.queryParams.subscribe((params:any) => {
      // console.log("params",params)
        if(params['respMessage']) {
         this.respMessage = params['respMessage']
        }else {
         this.router.navigate(['/orders']);
        }

        if(params['type']=='hard') {
          this.type='hard'
          this.shipment_type=params['shipment_type']
        }else {
          this.type='soft'
          this.service_id=params['service_id']
        }
      })
      console.log("respMessage",this.respMessage)
  }
  ngOnInit(): void {
    sessionStorage.setItem('status','0')
    switch(this.respMessage) {
      case 'Successful' : {
        this.status=true ;
        sessionStorage.removeItem('gift')
        sessionStorage.removeItem('card')
        sessionStorage.removeItem('promo_code')

        localStorage.removeItem('checkout_hard_form')
        localStorage.removeItem('checkout_soft_form')

        break ;
      };
      case 'Rejected' : {
        this.status=false;
        sessionStorage.removeItem("soft_list_names")
        sessionStorage.removeItem("soft_list_ids")
        sessionStorage.removeItem("soft_list_prices")
        sessionStorage.removeItem('promo_code')
        break ;
      }
    }
    // this.router.navigate(['/orders']);
  }
 
  backToInstantOrder(type:any) {
    if((localStorage.getItem('token'))) {
      if(type=='hard') {
        if(this.shipment_type=='read_made') {
          this.router.navigate(['/checkout'], {queryParams: { 'type': 'packaged'}})
        }
        else {
          this.router.navigate(['/checkout'])
        }
        
      }
      else {
        this.router.navigate(['/checkout'], {queryParams: { 'id': this.service_id}})
      }
    }
    else {
      let  initialState :any;
      if(this.type=='soft') {
        initialState = {
          data: this.service_id,
        };
       }
       else {
        if (this.shipment_type=='ready_made') {
          initialState = { 
            data:'packaged',
          };
         }
         else {
          initialState = {
            data:'unpackaged',
          };
       }
       }
      this.modalRef = this.modalService.show(UnauthWishlistComponent , { initialState, class: 'modal-md modal-dialog-centered'});
    }
  
  }
   
}
