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
  statusIndex:any ;
  matTabGroup!: any;
  status!:any
  constructor(private order:OrdersService){
    this.status=sessionStorage.getItem('status') 
    if(sessionStorage.getItem('status')){
      this.statusIndex= sessionStorage.getItem('status') 
      this.matTabGroup=this.statusIndex
    }else {
      this.statusIndex=0;
      sessionStorage.setItem("statusIndex",this.statusIndex)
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
