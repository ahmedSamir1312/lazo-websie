import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
 

@Component({
  selector: 'order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit{
  @Input('status') status:any;

  constructor(){
    if(sessionStorage.getItem('status')){
      this.status=sessionStorage.getItem('status') 
    }
  }
  ngOnInit(): void {
    console.log("status",this.status)
    switch(this.status){
      case 'new':  {
        break ;
      };
      case 'current':  {
        break ;
      };
      case 'finished':  {
        break ;
      };
      case 'cancelled':  {
        break ;
      }
    }

  }

}
