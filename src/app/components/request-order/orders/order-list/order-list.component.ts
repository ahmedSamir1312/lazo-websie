import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OrdersService } from '../../../../services/orders.service';
import Aos from 'aos';
import { MomentPipe } from '../../../../pipes/moment.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'order-list',
  standalone: true,
  imports: [CommonModule , RouterModule ,TranslateModule,MomentPipe ],  
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit{
  @Input('status') status:any;
  tab_name:any;
  orders:any=[];
  toogle_tabs:boolean=true ;
  constructor(private order:OrdersService , private spinner:NgxSpinnerService){
    Aos.init();  
    if(sessionStorage.getItem('status')){
      this.status=sessionStorage.getItem('status') 
    }
    else {
      this.status=0
      this.tab_name='new'
    }
 
    this.order.getRefreshOrderStep().subscribe((step_obj:any)=>{
      if(Object.keys(step_obj).length!=0) {
        this.toogle_tabs=true;
        this.status=step_obj?.number;
        // this.tab_name=step_obj?.name;
        switch(this.status){
          case 0:  {
            this.tab_name='new' ;
            break ;
          };
          case 1:  {
            this.tab_name='current';
            break ;
          };
          case 2:  {
            this.tab_name='finished';
            break ;
          };
          case 3:  {
            this.tab_name='cancelled';
            break ;
          }
        }
        this.getOrders(this.tab_name)
      } 
    })
  }

  ngOnInit(): void {
    
    switch(this.status){
      case '0':  {
        this.tab_name='new' ;
        break ;
      };
      case '1':  {
        this.tab_name='current';
        break ;
      };
      case '2':  {
        this.tab_name='finished';
        break ;
      };
      case '3':  {
        this.tab_name='cancelled';
        break ;
      }
    }
    this.getOrders(this.tab_name)
  }
 
  getOrders(name:any) {
    this.toogle_tabs=true;
    this.spinner.show()
    this.order.ordersList(name).subscribe((res:any)=>{
      this.spinner.hide()
      this.toogle_tabs=false;
      this.orders=res?.data['data']
     // console.log("orders",this.orders )
    },(err:any)=>{
      this.spinner.hide()
      this.toogle_tabs=false;
    })
  }

  manageOrder(order_id:any,status_id:any) { // complete 13 , cancel 12
    let form = {
      order_id: order_id,
      status_id:status_id
    }
   //console.log("tab_name",this.tab_name)
   this.order.manageOrder(form).subscribe((res:any)=>{
    //console.log("manageOrder",res?.data)
    if(res?.status){
      this.getOrders(this.tab_name)
    }
   })
  }
}
