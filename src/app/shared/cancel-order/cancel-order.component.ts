import { Component, EventEmitter, OnInit } from '@angular/core';
import { OrdersService } from '../../services/orders.service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-cancel-order',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './cancel-order.component.html',
  styleUrl: './cancel-order.component.scss'
})
export class CancelOrderComponent implements OnInit {
  data!:any;
  public event: EventEmitter<any> = new EventEmitter();
  constructor(private order:OrdersService ,public modalService: BsModalService , private toastr:ToastrService) {}
  ngOnInit(): void {
   // console.log(this.data)
  }
   

  manageOrder() {
     let form = {
      order_id: this.data?.order_id,
      status_id:this.data?.status_id
    }
    this.order.manageOrder(form).subscribe((res:any)=>{
   // console.log("manageOrder",res?.data)
    if(res?.status){
      this.event.emit(true) ;
      this.modalService.hide();
    }
    },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error');
    })
  }
}
