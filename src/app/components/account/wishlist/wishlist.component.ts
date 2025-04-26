import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductComponent } from '../../../shared/product/product.component';
import { EmptyProductComponent } from '../../../shared/empty-product/empty-product.component';
import { CartService } from '../../../services/cart.service';
import {TranslateModule} from '@ngx-translate/core';
import Aos from 'aos';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NewWishlistModelComponent } from '../new-wishlist-model/new-wishlist-model.component';
@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ CommonModule,FormsModule,MatTabsModule ,RouterModule ,ProductComponent,EmptyProductComponent,TranslateModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})

export class WishlistComponent implements OnInit {
  statusLabel:any='products';
  statusIndex:any=0;
  matTabGroup!: any;
  products:any=[];
  services:any=[];
  searchInputValue:any='';
  show_products:boolean=false;
  show_service:boolean=false ;
  use_search:boolean=false;
 public modalRef?: BsModalRef; 
 
  constructor(private service:CartService , public modalService: BsModalService){
    this.use_search=false;
    this.searchInputValue='';
  
    this.service.getWishlistDeleteItem().subscribe((res:any)=>{
      switch(res.type){
        case 'product': {
          this.products= this.products.filter((product:any) => {
            return product.id!=res?.id
          });
          break ; 
        }
       
        case 'service': {
          this.services= this.services.filter((service:any) => {
           return service.id!=res?.id
          });
          break ; 
        }
      }
    })
  }

  resetShowItem(event:any) {
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    this.wishlistShow(this.searchInputValue)
  }

  ngOnInit(): void {
    Aos.init();  
    this.wishlistShow(this.searchInputValue)
  }

  wishlistShow(search:any){
    this.show_products=true ;
    this.show_service=true ;
    this.service.wishlistShow(search).subscribe((res:any)=>{
     
      switch(this.statusIndex){
        case 0:{
          this.statusLabel='products';
          this.show_products=false ;
          this.products=res['data']?.products;
          break ; 
        }
       
        case 1:{
          this.statusLabel='services'
          this.show_service=false ;
          this.services=res['data']?.services;
          break ; 
        }
      }

      // console.log("Abbas",res ,res['data']?.products ,res['data']?.services ,this.show_products ,this.show_service)
     // console.log("wishlist",this.products , this.services)
    })
  }

  localSearchValue(searchInputValue:any){
    this.use_search=true
    // console.log("searchInputValue",searchInputValue)
    this.wishlistShow(this.searchInputValue)
  }

  createNewCollection(){  
    this.modalRef =this.modalService.show(NewWishlistModelComponent, {
      class: 'modal-md modal-dialog-centered',
      initialState: {
        data:'add',
      }
    });
    
  }
}
