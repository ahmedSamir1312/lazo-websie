import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent implements OnInit {
  public order_id:any =  this.route.snapshot.params['id']
  public order_type:any =  this.route.snapshot.params['type']
  constructor(private route:ActivatedRoute) {
    //collective  , soft , instant
   console.log("detail_params",this.order_id , this.order_type)
  }
  ngOnInit(): void {
   
  }

}
