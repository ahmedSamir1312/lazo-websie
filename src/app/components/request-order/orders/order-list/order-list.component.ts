import { CommonModule } from '@angular/common';
import { Component, Input, OnInit , ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OrdersService } from '../../../../services/orders.service';
import Aos from 'aos';
import { MomentPipe } from '../../../../pipes/moment.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
@Component({
  selector: 'order-list',
  standalone: true,
  imports: [CommonModule , RouterModule ,TranslateModule,MomentPipe ,MatPaginatorModule ],  
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit  {
  @Input('status') status:any;
  tab_name:any;
  orders:any=[];
  toogle_tabs:boolean=true ;
  @ViewChild('paginator') paginator!:MatPaginator;
  @Input() pageIndex:number =1;
  public total:any=0;
  constructor(private order:OrdersService , private spinner:NgxSpinnerService){
 
    Aos.init();  
    if(sessionStorage.getItem('status')){
      this.status=sessionStorage.getItem('status') 
    }
    else {
      this.status=0
      this.tab_name='pending'
    }
 
    this.order.getRefreshOrderStep().subscribe((step_obj:any)=>{
      if(Object.keys(step_obj).length!=0) {
        this.toogle_tabs=true;
        this.status=step_obj?.number;
        this.pageIndex=1;
        // this.tab_name=step_obj?.name;
        switch(this.status){
          case 0:  {
            this.tab_name='pending' ;
            break ;
          };
          case 1:  {
            this.tab_name='completed';
            break ;
          };
          // case 2:  {
          //   this.tab_name='finished';
          //   break ;
          // };
          // case 3:  {
          //   this.tab_name='cancelled';
          //   break ;
          // }
        }
        this.getOrders(this.tab_name,this.pageIndex)
      } 
    })
  }
  
  ngOnInit(): void {
    switch(this.status){
      case '0':  {
        this.tab_name='pending' ;
        break ;
      };
      case '1':  {
        this.tab_name='completed';
        break ;
      };
      // case '2':  {
      //   this.tab_name='finished';
      //   break ;
      // };
      // case '3':  {
      //   this.tab_name='cancelled';
      //   break ;
      // }
    }
    this.getOrders(this.tab_name,this.pageIndex)
  }
 
  getOrders(name:any, page:any) {
    this.toogle_tabs=true;
    this.spinner.show()
    this.order.ordersList(name,page).subscribe((res:any)=>{
      this.spinner.hide()
      this.toogle_tabs=false;
      this.orders=res?.data['data'];
      this.total=res?.data?.total;
     // console.log("orders",this.orders )
    },(err:any)=>{
      this.spinner.hide()
      this.toogle_tabs=false;
    })
  }

  manageOrder(order_id:any,status_id:any) { // complete 13 , cancel 12
    let form = {
      order_id: order_id,
      status_id:status_id,
    }
   //console.log("tab_name",this.tab_name)
   this.order.manageOrder(form).subscribe((res:any)=>{
    //console.log("manageOrder",res?.data)
    if(res?.status){
      this.getOrders(this.tab_name,this.pageIndex)
    }
   })
  }

 
  onPaginateChange(event:any){
    this.pageIndex=event.pageIndex+1;

    //console.log("pageIndex",event.pageIndex+1)
    this.getOrders(this.tab_name,this.pageIndex)
    // this.scroll_form.page=this.pageIndex ;
  } 

  
}
