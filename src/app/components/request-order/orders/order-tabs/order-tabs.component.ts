import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderListComponent } from '../order-list/order-list.component';
import { OrdersService } from '../../../../services/orders.service';
import { MatButtonModule } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-order-tabs',
  standalone: true,
  imports: [OrderListComponent,MatTabsModule,MatButtonModule,TranslateModule],
  templateUrl: './order-tabs.component.html',
  styleUrl: './order-tabs.component.scss'
})
export class OrderTabsComponent implements OnInit{
  @ViewChild(MatTabGroup, {static: false}) tabGroup!: MatTabGroup;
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

  ngOnDestroy(): void {
   sessionStorage.removeItem('status')
   this.order.setRefreshOrderStep({})
  }
}
