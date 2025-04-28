import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmptyProductComponent } from '../../../shared/empty-product/empty-product.component';
import { CartService } from '../../../services/cart.service';
import {TranslateModule} from '@ngx-translate/core';
import Aos from 'aos';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NewWishlistModelComponent } from '../new-wishlist-model/new-wishlist-model.component';
import { WishlistCaseTemplateComponent } from '../wishlist-case-template/wishlist-case-template.component';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
 
 
@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ CommonModule,FormsModule,MatTabsModule ,RouterModule  , MatButtonModule, MatMenuModule  ,EmptyProductComponent,TranslateModule , WishlistCaseTemplateComponent],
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

 
 unready_made:any = [] ;
 ready_made:any = [] ;
 collections:any = [] ;
 public collection_name:any ;
  public collection_id:any ; //= 80 // this.route.snapshot.params['id']
  selectedIndex:number =0
  @ViewChild('tabGroup') tabGroup!: MatTabGroup;
  constructor(private service:CartService , public modalService: BsModalService , private route:ActivatedRoute , private router:Router ,private cdr:ChangeDetectorRef){
    
    this.route.queryParams.subscribe(params => {
      this.products=[];
      this.services=[];
      this.collection_id = params['collection_id'];
      this.show_products=true ;
      this.show_service=true ;
      this.wishlistShow(this.collection_id)
      if(this.tabGroup) {
        this.tabGroup.selectedIndex = 0;
        this.statusIndex=0
       // console.log("tabGroup",this.tabGroup)
      }
      this.collectionList();
      
    })
 
    
    // this.use_search=false;
    // this.searchInputValue='';
  
    // this.service.getWishlistDeleteItem().subscribe((res:any)=>{
    //   switch(res.type){
    //     case 'product': {
    //       this.products= this.products.filter((product:any) => {
    //         return product.id!=res?.id
    //       });
    //       break ; 
    //     }
       
    //     case 'service': {
    //       this.services= this.services.filter((service:any) => {
    //        return service.id!=res?.id
    //       });
    //       break ; 
    //     }
    //   }
    // })
  }
 
  
  resetShowItem(event:any) {
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    this.wishlistShow(this.collection_id)
  }

  ngOnInit(): void {
    Aos.init();  
    
    // this.collection_name =this.collections.find((element: any) => element.tag_id == 0)?.name;
    // this.selectedIndex=0;
    // this.show_products=true ;
    // this.show_service=true ;
    // this.wishlistShow(this.collection_id)
    // this.collectionList();
    
  }

  ngAfterViewInit(){
   
    // timer(500).subscribe(()=>{
    //   console.log("collection ", this.collections)
    //   if(this.collections.length!=0) {
    //     this.collection_name =this.collections.find((element: any) => element.tag_id == 0)?.name;
    //     console.log("collection_name", this.collection_name)
    //   }
    // })
     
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
          //  (this.ready_made.length!=0) ? this.show_products=false : this.show_products=true
          // console.log("ready_made",this.ready_made)
          break ; 
        }
        case 2:{
          this.statusLabel='various_gifts'
          this.show_products=false;
          this.unready_made= this.products.filter((product:any) => {
            return product.type == "various_gifts";
           });
          //  (this.unready_made.length!=0) ? this.show_products=false : this.show_products=true
          // console.log("unready_made",this.unready_made)
          break ; 
        }
        case 3:{
          this.statusLabel='services';
          this.show_service=false ;
          this.services=res['data']?.services;
         // console.log("services",this.services)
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

  createNewCollection(type:any ){  
    this.modalRef =this.modalService.show(NewWishlistModelComponent, {
      class: 'modal-md modal-dialog-centered',
      initialState: {
        data:type,
        collection :this.collections.find((element: any) =>  element.id == this.collection_id) 
      }
    });
   
    this.modalRef?.content.onClose?.subscribe((result: any) => {
      if(type=='edit') {
        this.collections = this.collections.map((element: any) => {
          if (element.id == result?.id) {
            this.collection_name=result.name;
            return { ...element, name: result.name }; 
          }
          return element;  
        });
      }
      else {
        this.collections.push(result)
      }
    });
  
  }

  deleteCollection(){
    this.service.deleteCollcetion(this.collection_id).subscribe((res:any)=>{
     // console.log("deleteCollcetion",res)
      this.collections=this.collections.filter((element: any) => element.id != this.collection_id)
      this.collections.find((element: any , index:any) => { 
        if(element.tag_id == 0) {
        // this.selectedIndex =index
        this.collection_id=element.id
        this.router.navigate(['wishlist'], {queryParams: {collection_id:this.collection_id}}) 
       
      }}) 
    })
     
   }
  emptyCollection(){
    this.service.emptyCollection(this.collection_id).subscribe((res:any)=>{
     // console.log("emptyCollection",res)
      this.products=[]
      this.ready_made=[]
      this.unready_made=[]
      this.services=[]
    })
      
   }

  collectionList(){
    this.service.collectionShow().subscribe((res:any)=>{
      this.collections=res['data'];
      this.collection_name =this.collections.find((element: any , index:any) =>{ 
        if( element?.id == this.collection_id ) {
          this.selectedIndex=index;
          return element 
        }
      })?.name ;
     
     // console.log("collectionList",this.collections)
    })
  }
  
  getCollectionWishlist(collection_id:number){
    this.service.collectionWishlist(collection_id).subscribe((res:any)=>{
    //  console.log("collectionWishlist",res)
    })
  }
 
  selectCollection(index: number , collection:any) {
    this.selectedIndex = index;
    this.collection_name=collection?.name;
    this.collection_id=collection?.id
    this.router.navigate(['wishlist'], {queryParams: {collection_id:this.collection_id}}) 
  }
}
