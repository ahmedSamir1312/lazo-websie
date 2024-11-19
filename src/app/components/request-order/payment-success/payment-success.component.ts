import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'payment-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.scss'
})
export class PaymentSuccessComponent implements OnInit{
  respMessage!:any;
  status!:boolean;
  constructor(public modalService: BsModalService ,public route:ActivatedRoute , public router:Router ) {
    this.route.queryParams.subscribe((params:any) => {
      // console.log("params",params)
        if(params['respMessage']) {
         this.respMessage = params['respMessage']
        }else {
          // this.router.navigate(['/orders']);
        }
      })
      console.log("respMessage",this.respMessage)
  }
  ngOnInit(): void {
    switch(this.respMessage) {
      case 'Successful' : {
        this.status=true
        break ;
      };
      case 'Rejected' : {
        this.status=false
        break ;
      }
    }
    // this.router.navigate(['/orders']);
  }

}
