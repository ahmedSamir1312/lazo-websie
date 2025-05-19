import { Component, OnInit } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { timer } from 'rxjs';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-reset-cart',
  standalone: true,
  imports: [],
  templateUrl: './reset-cart.component.html',
  styleUrl: './reset-cart.component.scss'
})
export class ResetCartComponent implements OnInit {
  bsModalRed!:BsModalRef;
  constructor(private cart_service:CartService , public modalService:BsModalService){}
  ngOnInit(): void {
   
  }

  resetCart(){
    this.cart_service.resetCart().subscribe((res:any)=>{
     localStorage.removeItem('cart_city_id')
      timer(500).subscribe(()=>{
        this.modalService.hide()
      })
    })
  }

}
