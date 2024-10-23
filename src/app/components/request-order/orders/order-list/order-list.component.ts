import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { OrdersService } from '../../../../services/orders.service';
 

@Component({
  selector: 'order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit{
  @Input('status') status:any;
  tab_name:any;
  tab_number:any
  constructor(private order:OrdersService){
    if(sessionStorage.getItem('status')){
      this.tab_number=sessionStorage.getItem('status') 
    }
    this.order.getRefreshOrderStep().subscribe((step_obj:any)=>{
      console.log("step_name",step_obj)
      if(Object.keys(step_obj).length!=0) {
        this.tab_number=step_obj?.number;
        this.tab_name=step_obj?.name;
      }
    })
  }

  ngOnInit(): void {
    this.status= this.tab_number
    console.log(typeof(this.status))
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
   

  }
 
  getOrders(name:any) {

  }
}
