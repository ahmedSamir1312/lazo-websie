import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { NewWishlistModelComponent } from '../new-wishlist-model/new-wishlist-model.component';
import { BsModalService } from 'ngx-bootstrap/modal';
import { RouterModule } from '@angular/router';
import { timer } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../../../../services/cart.service';
import { TranslateModule } from '@ngx-translate/core';
 
@Component({
  selector: 'new-wishlist-folder',
  standalone: true, 
  imports: [CommonModule ,RouterModule ,FormsModule ,TranslateModule,ReactiveFormsModule ,MatStepperModule ,NewWishlistModelComponent],
  templateUrl: './new-wishlist-folder.component.html',
  styleUrl: './new-wishlist-folder.component.scss'
})
export class NewWishlistFolderComponent implements OnInit {
  isLinear = false;
  folders:any=[] ;
  form!:FormGroup;
  data:any;
  collections:any = [];
  collection_id:any;
  
  constructor( private service:CartService , private snackBar: MatSnackBar,private formBuilder:FormBuilder,public modalService: BsModalService) {
    this.collectionList()
  }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name:['',Validators.required]
    })

   // console.log("Data",this.data)
    if(this.data?.collection_id) {
      this.collection_id=this.data?.collection_id
    }
  }


  collectionList(){
    this.service.collectionShow().subscribe((res:any)=>{
      this.collections=res['data'];
      this.collection_id =this.collections.find((element: any) => element.tag_id == 0)?.id;
      this.collections = this.collections.map((element: any) => {
        if (element.id == this.collection_id ) {
          return { ...element, status: true }; 
        }
        return { ...element, status: false }; 
      });
     // console.log("collectionList",this.collections)
    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
  }

  changeCollection(){
    this.service.addToWishList(this.data.type,this.data.item_id,this.collection_id).subscribe((res:any)=>{
    // console.log("addToWishList",res)
      this.snackBar.open(res?.message, 'Close', {
        duration: 5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
  }

  changeFilter(event:any,collection:any){
     //console.log(event.target.checked)
     if(event.target.checked==true) {
      this.collection_id=collection?.id;
      this.service.addToWishList(this.data.type,this.data.item_id, this.collection_id).subscribe((res:any)=>{
      // console.log("addToWishList",res)
       this.snackBar.open(res?.message, 'Close', {
        duration: 5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
      },(err:any)=>{
        this.snackBar.open(err.error.errors[0], 'Close', {
          duration:5000,
          horizontalPosition:'start',
          verticalPosition: 'bottom',
        })
      })
    }
  }

  saveSelectedFolder(){ 
    timer(100).subscribe(()=>{
      this.modalService.hide();
      // this.snackBar.open('Item was successfully added to the selected collection', 'Close', {
      //   duration: 5000,
      //   horizontalPosition:'start',
      //   verticalPosition: 'bottom',
      // })
     }) 
  }

  backCollectionList(event:any,stepper:MatStepper) {
    this.collections.push(event)
    stepper.previous();
  }

}
