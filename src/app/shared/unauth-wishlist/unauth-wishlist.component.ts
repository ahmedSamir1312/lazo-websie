import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { timer } from 'rxjs';

@Component({
  selector: 'unauth-wishlist',
  standalone: true,
  imports: [CommonModule ],
  templateUrl: './unauth-wishlist.component.html',
  styleUrl: './unauth-wishlist.component.scss'
})
export class UnauthWishlistComponent implements OnInit {
  // public modalRef?: BsModalRef; 
  constructor(private router:Router,public modalService: BsModalService) {}
  ngOnInit() {
     
  }

  goWishlistAuth(status:any) {
    this.modalService.hide();
    timer(100).subscribe((res:any)=>{
      switch(status) {
        case "login" :{
          this.router.navigate(['auth/login'])
          break ;
        };
        case "signup" :{
          this.router.navigate(['auth/signup'])
          break ;
        }
       
      }
    })
  }
 }
