import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {  BsModalService } from 'ngx-bootstrap/modal';
import { timer } from 'rxjs';

@Component({
  selector: 'unauth-wishlist',
  standalone: true,
  imports: [CommonModule ,TranslateModule],
  templateUrl: './unauth-wishlist.component.html',
  styleUrl: './unauth-wishlist.component.scss'
})
export class UnauthWishlistComponent implements OnInit {
 public data : any; 
 public id :any;
  constructor(private router:Router,public modalService: BsModalService) {}
  ngOnInit() {
    // console.log("bodybodybodybody",this.data )
  }

  goWishlistAuth(status:any) {
    this.modalService.hide();
    timer(100).subscribe((res:any)=>{
      switch(status) {
        case "login" :{
          this.router.navigate(['auth'], {queryParams: { path: this.data}})
          break ;
        };
        case "signup" :{
          this.router.navigate(['auth/signup'], {queryParams: { path:this.data}})
          break ;
        }
       
      }
    })
  }
 }
