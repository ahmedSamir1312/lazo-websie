import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';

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
  constructor(private formBuilder:FormBuilder ,public modalService: BsModalService) {}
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
 
  submit() {
    if(this.title=='add') {
      console.log("add new collection")
    }
    else {
      console.log("edit collection")
    }
   
  }
}
