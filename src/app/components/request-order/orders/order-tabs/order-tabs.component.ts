import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderListComponent } from '../order-list/order-list.component';
import { OrdersService } from '../../../../services/orders.service';

@Component({
  selector: 'app-order-tabs',
  standalone: true,
  imports: [OrderListComponent,MatTabsModule],
  templateUrl: './order-tabs.component.html',
  styleUrl: './order-tabs.component.scss'
})
export class OrderTabsComponent implements OnInit{

  statusLabel:any ;
  statusIndex:any=0;
  matTabGroup!: any;
 
  constructor(private order:OrdersService){
    if(sessionStorage.getItem('status')){
      this.matTabGroup = sessionStorage.getItem('status') 
    }
    else {
      this.statusIndex=0;
      sessionStorage.setItem("status",this.statusIndex)
    }
  }

  resetShowItem(event:any) {
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    sessionStorage.setItem("status",this.statusIndex)
    this.order.setRefreshOrderStep({name:this.statusLabel , number:this.statusIndex})
  }

  ngOnInit(): void {
  
  }

}
