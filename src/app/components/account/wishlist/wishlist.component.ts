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
import { WishlistCaseTemplateComponent } from '../wishlist-case-template/wishlist-case-template.component';
 
@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ CommonModule,FormsModule,MatTabsModule ,RouterModule  ,EmptyProductComponent,TranslateModule , WishlistCaseTemplateComponent],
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

 all_itmes:any = [] ;
 unready_made:any = [] ;
 ready_made:any = [] ;
 collections:any = [] ;
 collection_id:number=80;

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
    this.wishlistShow(this.collection_id)
  }

  ngOnInit(): void {
    Aos.init();  
    this.show_products=true ;
    this.show_service=true ;
    this.wishlistShow(this.collection_id)
    this.collectionList();
    // this.getCollectionWishlist(80);
  }

   //wishlistShow(search:any){ 
    wishlistShow(collection_id:number){
    
    // this.service.wishlistShow(search).subscribe((res:any)=>{
      this.service.collectionWishlist(collection_id).subscribe((res:any)=>{
     // type = "ready_made_gifts"
      switch(this.statusIndex){
        case 0:{
          this.statusLabel='all';
          this.products =res['data']?.products;
          this.services=res['data']?.services;
          this.show_products=false ;
          this.show_service=false ; 
          // this.all_itmes=[...this.products , ...this.services];

          this.ready_made= this.products.filter((product:any) => {
            return product.type == "ready_made_gifts";
           });

           this.unready_made= this.products.filter((product:any) => {
            return product.type == "various_gifts";
           });

          break ; 
        }
       
        case 1:{
          this.statusLabel='ready_made_gifts'
          this.show_products=false ;
          this.ready_made= this.products.filter((product:any) => {
            return product.type == "ready_made_gifts";
           });
          break ; 
        }
        case 2:{
          this.statusLabel='various_gifts'
          this.show_products=false;
          this.unready_made= this.products.filter((product:any) => {
            return product.type == "various_gifts";
           });
          break ; 
        }
        case 3:{
          this.statusLabel='services';
          this.show_service=false ;
          this.services=res['data']?.services;
          break ; 
        }
      }

      // console.log("Abbas",res ,res['data']?.products ,res['data']?.services ,this.show_products ,this.show_service)
     // console.log("wishlist",this.products , this.services)
    })
  }

  // localSearchValue(searchInputValue:any){
  //   this.use_search=true
  //   // console.log("searchInputValue",searchInputValue)
  //   this.wishlistShow(this.collection_id)
  // }

  createNewCollection(){  
    this.modalRef =this.modalService.show(NewWishlistModelComponent, {
      class: 'modal-md modal-dialog-centered',
      initialState: {
        data:'add',
      }
    });
    
  }

  collectionList(){
    this.service.collectionShow().subscribe((res:any)=>{
      this.collections=res['data'];
      console.log("collectionList",this.collections)
    })
  }
  
  getCollectionWishlist(collection_id:number){
    this.service.collectionWishlist(collection_id).subscribe((res:any)=>{
      console.log("collectionWishlist",res)
    })
  }
}
