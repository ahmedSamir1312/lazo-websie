import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CartService } from '../../../../services/cart.service';


@Component({
  selector:  'new-wishlist-model',
  standalone: true,
  imports: [CommonModule,TranslateModule,FormsModule,ReactiveFormsModule,MatInputModule,MatFormFieldModule], 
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
  from_input!:boolean;
  submitted:boolean=false;
  
  @Output() onClose = new EventEmitter<any>();
  @Output() backCollections = new EventEmitter<any>();
  constructor(private formBuilder:FormBuilder , private snackBar: MatSnackBar,public modalService: BsModalService , private service:CartService) {}
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name:['',Validators.required]
    })

    this.title=this.type
    if(this.type) {
      this.title=this.type;
      this.from_input=true;
    }
    else {
      this.title=this.data;
      this.from_input=false;
    }
  }
 
  ngAfterViewInit() {
    if(this.title=='edit') {
      this.form.patchValue({
        name: this.collection.name 
      })
    }
  }
  get f():any {return this.form.controls}
  submit() {
    this.submitted=true;
    if(this.form.invalid){
      return;
    }

    if(this.title=='add') {
      this.service.createCollection(this.form.value.name).subscribe((res:any)=>{
      this.submitted=false;
      this.onClose.emit(res?.data);
      if(!this.from_input) {
       this.modalService.hide();
      }
       
     },(err:any)=>{
      this.submitted=false;
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
       
    }
    else {
      let form = {
        ...this.form.value , 
        collection_id:this.collection.id
      }
       this.service.editCollection(form).subscribe((res:any)=>{
        this.submitted=false;
        //console.log("editCollection",res?.data)
        this.onClose.emit(res?.data);
        this.modalService.hide();
       },(err:any)=>{
        this.submitted=false;
        this.snackBar.open(err.error.errors[0], 'Close', {
          duration:5000,
          horizontalPosition:'start',
          verticalPosition: 'bottom',
        })
      })
    }
  }
}
