import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CartService } from '../../../services/cart.service';

@Component({
  selector:  'new-wishlist-model',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule], 
  templateUrl: './new-wishlist-model.component.html',
  styleUrl: './new-wishlist-model.component.scss'
})
export class NewWishlistModelComponent implements OnInit {
  form!:FormGroup;
  title:any='';
  @Input('type') type:any='';
  data!: string;
  collection:any
  public modalRef?: BsModalRef;
  onClose: EventEmitter<any> = new EventEmitter();
  constructor(private formBuilder:FormBuilder ,public modalService: BsModalService , private service:CartService) {}
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name:['',Validators.required]
    })

    this.title=this.type
    if(this.type) {
      this.title=this.type
    }else {
      this.title=this.data
    }
   console.log("title title title" ,this.title)
  }
 
  ngAfterViewInit() {
    if(this.title=='edit') {
      this.form.patchValue({
        name: this.collection.name 
      })
    }
  }
  submit() {
    if(this.title=='add') {
      console.log("add new collection")
     this.service.createCollection(this.form.value.name).subscribe((res:any)=>{
      console.log("createCollection",res)
      this.onClose.emit(res?.data);
      this.modalService.hide();
       
     })
       
    }
    else {
      let form = {
        ...this.form.value , 
        collection_id:this.collection.id
      }
       this.service.editCollection(form).subscribe((res:any)=>{
        console.log("editCollection",res?.data)
        this.onClose.emit(res?.data);
        this.modalService.hide();
       })
    }
  }
}
