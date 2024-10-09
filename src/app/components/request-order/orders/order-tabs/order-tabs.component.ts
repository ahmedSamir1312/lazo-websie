import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderListComponent } from '../order-list/order-list.component';

@Component({
  selector: 'app-order-tabs',
  standalone: true,
  imports: [OrderListComponent,MatTabsModule],
  templateUrl: './order-tabs.component.html',
  styleUrl: './order-tabs.component.scss'
})
export class OrderTabsComponent implements OnInit{

  statusLabel:any='new';
  statusIndex:any='0';
  matTabGroup!: any;
  status!:any
  constructor(){
    this.status=sessionStorage.getItem('status') 
    if(sessionStorage.getItem('status')){
      this.status= sessionStorage.getItem('status') 
      console.log("statusstatusstatusstatus",this.status)
    }
  }

  resetShowItem(event:any) {
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    sessionStorage.setItem("status",this.statusIndex)
  }

  ngOnInit(): void {
  
  }

}
