import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { OrdersService } from '../../../../services/orders.service';
import { RateOrderProductsComponent } from '../../../../shared/rate-order-products/rate-order-products.component';
import { CancelOrderComponent } from '../../../../shared/cancel-order/cancel-order.component';
import { MomentPipe } from '../../../../pipes/moment.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import Aos from 'aos';
@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule,RouterModule,ModalModule,TranslateModule,MomentPipe],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent implements OnInit {
  public tab_name:any =  this.route.snapshot.params['name']
  public order_id:any =  this.route.snapshot.params['id']
  public order_type:any =  this.route.snapshot.params['type']
  public order:any ;
  public modalRef?:BsModalRef;
  toogle_tabs:boolean=true ;
  constructor(private service:OrdersService,private route:ActivatedRoute ,public modalService: BsModalService , private spinner:NgxSpinnerService) {
    //collective  , hard , instant
  //  console.log("detail_params", this.tab_name ,this.order_id , this.order_type)
  Aos.init();  
  }
  ngOnInit(): void {
   this.getOrderDetails();
  }

  getOrderDetails() {
    this.toogle_tabs=true;
    this.spinner.show()
    this.service.orderDetails(this.order_id).subscribe((res:any)=>{
    this.spinner.hide()
    this.toogle_tabs=false;
    this.order=res?.data;
    //console.log("order details",this.order)
   },(err:any)=>{
    this.spinner.hide()
    this.toogle_tabs=false;
   })
  }

  manageOrder(order_id:any,status_id:any) { // complete 13 , cancel 12
    const initialState = {
      data : {order_id: order_id,status_id:status_id}
    };

    this.modalRef = this.modalService.show(CancelOrderComponent, { initialState, class: 'modal-md modal-dialog-centered'});
    this.modalRef.content.event.subscribe((id:any) => {
      this.toogle_tabs=true;
      this.service.orderDetails(this.order_id).subscribe((res:any)=>{
      this.toogle_tabs=false;
      this.order=res?.data;
      //console.log("order details",this.order)
      },(err:any)=>{
      this.spinner.hide()
      this.toogle_tabs=false;
    })
   });
  }

  rateOrderProducts() {
    const initialState = {
      data:{items:this.order?.order_items,is_rated:this.order?.rating}
    };
    this.modalRef = this.modalService.show(RateOrderProductsComponent, { initialState, class: 'modal-lg modal-dialog-centered'});
    this.modalRef.onHidden?.subscribe(() => {
    const componentInstance: any = this.modalRef?.content;
      if (componentInstance?.isSavedSuccessfully) {
        this.toogle_tabs=true;
        this.service.orderDetails(this.order_id).subscribe((res:any)=>{
        this.toogle_tabs=false;
        this.order=res?.data;
        //console.log("order details",this.order)
        },(err:any)=>{
        this.spinner.hide()
        this.toogle_tabs=false;
      })
      }
    });
  }
 
}
