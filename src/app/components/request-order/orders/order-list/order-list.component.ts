import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OrdersService } from '../../../../services/orders.service';
 

@Component({
  selector: 'order-list',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit{
  @Input('status') status:any;
  tab_name:any;
  // tab_number:any
  constructor(private order:OrdersService){
  
    if(sessionStorage.getItem('status')){
      this.status=sessionStorage.getItem('status') 
    }
    else {
      this.status=0
      this.tab_name='new'
    }
 
    this.order.getRefreshOrderStep().subscribe((step_obj:any)=>{
      if(Object.keys(step_obj).length!=0) {
        this.status=step_obj?.number;
        this.tab_name=step_obj?.name;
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
    this.order.ordersList(name).subscribe((res:any)=>{
      console.log("orders",res?.data['data'])
    })
  }
}
