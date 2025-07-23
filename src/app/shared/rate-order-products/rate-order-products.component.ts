 

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { NgxStarsModule } from 'ngx-stars';
import { OrdersService } from '../../services/orders.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'rate-order-products',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ModalModule,
    FormsModule,
    ReactiveFormsModule,
    NgxStarsModule
  ],
  templateUrl: './rate-order-products.component.html',
  styleUrl: './rate-order-products.component.scss'
})
export class RateOrderProductsComponent implements OnInit {
  public modalRef?: BsModalRef;
  data: any;
  form!: FormGroup;
  public order_id: any = this.route.snapshot.params['id'];
  is_rated: any;
  isSavedSuccessfully:boolean=true;
  flatOrderItems: { parent_index: number, orderItem: any }[] = [];


  constructor(
    public order: OrdersService,
    public route: ActivatedRoute,
    public modalService: BsModalService,
    private formBuilder: FormBuilder,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      lists: this.formBuilder.array([])
    });
   this.is_rated = this.data.is_rated;
   this.initForm();
 
  }

  lists(): FormArray {
    return this.form.get('lists') as FormArray;
  }

  initForm(): void {
    const formArray = this.lists();
    for (const group of this.data.items) {
      for (const item of group.order_items) {
        formArray.push(this.formBuilder.group({
          order_items_ids: item.id,
          ratings: item.rating || 0,
          comments: item.rating_comment || ''
        }));
      }
    }
  }

  getFormIndex(orderItemId: number): number {
    return this.lists().controls.findIndex(ctrl => ctrl.value.order_items_ids === orderItemId);
  }

  onRatingSet(index: number, rating: number): void {
 
    this.lists().at(index).get('ratings')?.setValue(rating);
  }

  
  isEmptyObject(obj: any) {
    return obj && Object.keys(obj).length !== 0;
  }

 

  // newList(): FormGroup {
  //   return this.formBuilder.group({
  //     order_items_ids: [null, Validators.required],
  //     ratings: [0, Validators.required],
  //     comments: ['', Validators.required],
  //   });
  // }

  // addList(item: any) {
  //   const group = this.newList();
  //   group.patchValue({
  //     order_items_ids: item.id,
  //     ratings: item.rating || 0,
  //     comments: item.rating_comment || '',
  //   });
  //   this.lists().push(group);
  // }

  // get f(): any {
  //   return this.form.controls;
  // }

  // onRatingSet(index: number, event: any) {
  //   this.lists().at(index).patchValue({ ratings: event });
  // }

  saveRating() {
   // console.log("this.form.value.lists",this.form.value.lists)
    this.order.ratingOrder(this.form.value.lists).subscribe(
      (res: any) => {
        if (res?.status === true) {
          this.isSavedSuccessfully = true;
          this.modalService.hide();
          this.order.orderDetails(this.order_id);
        }
      },
      (err: any) => {
        this.toastr.error(err?.error?.errors[0], 'error');
      }
    );
  }
}
