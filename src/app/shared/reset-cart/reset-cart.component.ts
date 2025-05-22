import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { timer } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { PublicService } from '../../services/public.service';

@Component({
  selector: 'app-reset-cart',
  standalone: true,
  imports: [],
  templateUrl: './reset-cart.component.html',
  styleUrl: './reset-cart.component.scss'
})
export class ResetCartComponent implements OnInit {
  bsModalRed!:BsModalRef;
   @Output() resetCartEvent = new EventEmitter<boolean>();
  constructor(private cart_service:CartService ,public public_service:PublicService , public modalService:BsModalService){}
  ngOnInit(): void {
   
  }

  resetCart(){
    this.cart_service.resetCart().subscribe((res:any)=>{
     localStorage.removeItem('cart_city_id')
     this.public_service.setCartNotificationRefresh(0)
     this.resetCartEvent.emit(true)
      timer(500).subscribe(()=>{
        this.modalService.hide()
      })
    })
  }

  cancel() {
   const cart_count = sessionStorage.getItem('cart_count')
   if(cart_count) {
     this.public_service.setCartNotificationRefresh(cart_count)
   }
   this.resetCartEvent.emit(false)
   timer(500).subscribe(()=>{
      this.modalService.hide()
   })
  }

}
