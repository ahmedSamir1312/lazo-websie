import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { ProductComponent } from '../../shared/product/product.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ CommonModule,FormsModule,MatTabsModule ,RouterModule ,ProductComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})

export class WishlistComponent implements OnInit {
  statusLabel:any='products';
  // statusIndex:any;
  matTabGroup!: any;
  products:any=[];
  services:any=[];
  searchInputValue:any;
  constructor(private service:CartService){
    if(sessionStorage.getItem('tab')){
      this.matTabGroup=sessionStorage.getItem('tab')?.toString()
    }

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
    // this.statusIndex =event.index
    this.wishlistShow()
  }

  ngOnInit(): void {
     this.wishlistShow()
  }

  wishlistShow(){
    this.service.wishlistShow().subscribe((res:any)=>{
      switch(this.statusLabel){
        case 'products':{
          this.products=res['data']?.products
          break ; 
        }
       
        case 'services':{
          this.services=res['data']?.services
          break ; 
        }
      }
    })
  }

  localSearchValue(searchInputValue:any){
    console.log("searchInputValue",searchInputValue)
  }
}
