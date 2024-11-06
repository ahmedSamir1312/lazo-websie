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
  order_id:any;
  constructor(private route:ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      console.log("params",params['id'])
       if(params['id']) {
        this.order_id=params['id']
       } 
    });
  }
  ngOnInit(): void {
   
  }

}
