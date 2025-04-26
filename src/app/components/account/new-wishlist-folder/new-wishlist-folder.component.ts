import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { NewWishlistModelComponent } from '../new-wishlist-model/new-wishlist-model.component';
import { BsModalService } from 'ngx-bootstrap/modal';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'new-wishlist-folder',
  standalone: true, 
  imports: [CommonModule ,RouterModule ,FormsModule ,ReactiveFormsModule ,MatStepperModule ,NewWishlistModelComponent],
  templateUrl: './new-wishlist-folder.component.html',
  styleUrl: './new-wishlist-folder.component.scss'
})
export class NewWishlistFolderComponent implements OnInit {
  isLinear = false;
  folders:any=[] ;
  form!:FormGroup;

  constructor(private formBuilder:FormBuilder,public modalService: BsModalService) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name:['',Validators.required]
    })
  }

  changeFilter(){

  }

  saveSelectedFolder(){
    
  }
}
