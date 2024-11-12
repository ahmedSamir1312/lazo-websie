import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray , FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { NgxStarRatingModule } from 'ngx-star-rating';
@Component({
  selector: 'rate-order-products',
  standalone: true,
  imports: [CommonModule,ModalModule,FormsModule,ReactiveFormsModule,NgxStarRatingModule],
  templateUrl: './rate-order-products.component.html',
  styleUrl: './rate-order-products.component.scss'
})
export class RateOrderProductsComponent implements OnInit{
  public modalRef?:BsModalRef;
  data:any;
  form!:FormGroup;
  constructor(public modalService: BsModalService , private formBuilder:FormBuilder){}
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      lists: this.formBuilder.array([]),
    }) 
  //  console.log("RateOrderProductsComponent",this.data)
  for(let i=0 ; i<this.data.length ; i++) {
    this.addList();
    this.f['lists']['controls'][i]['controls']['order_items_ids'].value=this.data[i]?.id
    console.log("listsssss", i, this.f['lists']['controls'][i]['controls'] )
   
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
      ratings:[null,Validators.required],
      comments:[null,Validators.required],
    });
 
  }

  addList() {
    this.lists().push(this.newList()); 
  } 

  get f():any {return this.form.controls}
 
  saveRating() {
    console.log("saveRating",this.form.value)
  }
}
