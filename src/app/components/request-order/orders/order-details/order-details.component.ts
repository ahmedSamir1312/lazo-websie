import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { OrdersService } from '../../../../services/orders.service';
import { RateOrderProductsComponent } from '../../../../shared/rate-order-products/rate-order-products.component';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule,RouterModule,ModalModule,RateOrderProductsComponent],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent implements OnInit {
  public tab_name:any =  this.route.snapshot.params['name']
  public order_id:any =  this.route.snapshot.params['id']
  public order_type:any =  this.route.snapshot.params['type']
  public order:any ;
  public modalRef?:BsModalRef;
 
  constructor(private service:OrdersService,private route:ActivatedRoute ,public modalService: BsModalService) {
    //collective  , hard , instant
  //  console.log("detail_params", this.tab_name ,this.order_id , this.order_type)
  
  }
  ngOnInit(): void {
   this.getOrderDetails();
  }
  getOrderDetails() {
   this.service.orderDetails(this.order_id).subscribe((res:any)=>{
    this.order=res?.data;
    console.log("order details",this.order)
   })
  }

  manageOrder(order_id:any,status_id:any) { // complete 13 , cancel 12
    let form = {
      order_id: order_id,
      status_id:status_id
    }
   console.log("tab_name",this.tab_name)
   this.service.manageOrder(form).subscribe((res:any)=>{
    console.log("manageOrder",res?.data)
    if(res?.status){
      this.getOrderDetails()
    }
   })
  }

  rateOrderProducts() {
    const initialState = {
      data:this.order?.order_items,
    };
 
    this.modalRef = this.modalService.show(RateOrderProductsComponent, { initialState, class: 'modal-lg modal-dialog-centered'});
  }


  


}
