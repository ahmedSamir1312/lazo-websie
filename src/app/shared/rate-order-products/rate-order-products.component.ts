import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray , FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { NgxStarsModule } from 'ngx-stars';
import { OrdersService } from '../../services/orders.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'rate-order-products',
  standalone: true,
  imports: [CommonModule,TranslateModule,ModalModule,FormsModule,ReactiveFormsModule,NgxStarsModule],
  templateUrl: './rate-order-products.component.html',
  styleUrl: './rate-order-products.component.scss'
})
export class RateOrderProductsComponent implements OnInit{
  public modalRef?:BsModalRef;
  data:any;
  form!:FormGroup;
  public order_id:any =  this.route.snapshot.params['id'];
  is_rated:any;

  constructor(public order:OrdersService, public route:ActivatedRoute , public modalService: BsModalService , private formBuilder:FormBuilder , private toastr:ToastrService){}
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      lists: this.formBuilder.array([]),
    }) 
    this.is_rated=this.data.is_rated
    //console.log("datadata",this.data.items,this.data.is_rated)
      
    for(let i=0 ; i<this.data.items.length ; i++) {
      this.addList();
      this.f['lists']['controls'][i]['controls']['order_items_ids'].value=this.data.items[i]?.id;
      this.f['lists']['controls'][i]['controls']['comments'].value=this.data.items[i]?.rating_comment;
      // if( this.f['lists']['controls'][i]['controls']['ratings'].value=this.data.items[i]?.rating!=0){
      //   this.toggle_rate=true
      // }
      // else {
      //   this.toggle_rate=false
      // }
    }
 
  }

  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }
 
  lists():any {
    return this.form.get('lists') as FormArray;
  }

  newList(): FormGroup {
    return  this.formBuilder.group({
      order_items_ids:[null,Validators.required],
      ratings:[0,Validators.required],
      comments:[null,Validators.required],
    });
 
  }

  addList() {
    this.lists().push(this.newList()); 
  } 

  get f():any {return this.form.controls}
 
  onRatingSet(index:any,event:any) {
    this.f['lists']['controls'][index].patchValue({
      ratings:event
    })
  }

  saveRating() {
   this.order.ratingOrder(this.form.value.lists).subscribe((res:any)=>{
    if(res?.status==true) {
      this.modalService.hide()
      this.order.orderDetails(this.order_id)
    }
    
   },(err:any)=>{
    this.toastr.error(err?.error?.errors[0],'error');
   })
  }
}
