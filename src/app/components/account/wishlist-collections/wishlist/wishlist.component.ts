import {  Component, OnInit, ViewChild } from '@angular/core';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import Aos from 'aos';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NewWishlistModelComponent } from '../new-wishlist-model/new-wishlist-model.component';
import { WishlistCaseTemplateComponent } from '../wishlist-case-template/wishlist-case-template.component';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { NgxSpinnerService } from 'ngx-spinner';
import { EmptyProductComponent } from '../../../../shared/empty-product/empty-product.component';
import { CartService } from '../../../../services/cart.service';
import { timer } from 'rxjs';
 
 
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
 
  show_products:boolean=false;
  show_service:boolean=false ;
 
 public modalRef?: BsModalRef;

 is_empty_collection:boolean=false;
 unready_made:any = [] ;
 ready_made:any = [] ;
 collections:any = [] ;
 public collection_name:any ;
 public collection_id:any ; 
 selectedIndex:number =0
 mob_toggle:boolean=false;
  @ViewChild('tabGroup') tabGroup!: MatTabGroup; 
  constructor(private service:CartService ,private observer:BreakpointObserver , private spinner: NgxSpinnerService, public modalService: BsModalService , private snackBar: MatSnackBar , private route:ActivatedRoute , private router:Router){
    this.observer.observe([ Breakpoints.XSmall] ).subscribe((screenSizes: any) => { // ['(max-width:800px)']
      if (screenSizes.matches) {
       this.mob_toggle=true
      }
      else {
        this.mob_toggle=false
      }
    })

    this.service.getWishlistDeleteItem().subscribe((res:any)=>{
     
      if(res) {
      
        switch(res.type){
          case 'product': {
            if(this.statusLabel=='all'){
              this.products= this.products.filter((product:any) => {
                return product.id!=res?.id
              });
            }
            else if(this.statusLabel=='ready_made_gifts') {
              this.ready_made= this.ready_made.filter((product:any) => {
                return product.id!=res?.id
            });
            }
            else if(this.statusLabel=='various_gifts') {
              this.unready_made= this.unready_made.filter((product:any) => {
              return product.id!=res?.id
              });
            }
            break ; 
          }
        
          case 'service': { 
            this.services= this.services.filter((service:any) => {
              return service.id!=res?.id
            });
            break ; 
          }
        }

        this.collections =this.collections.map((element: any , index:any) =>{ 
          if( element?.id == this.collection_id ) {
            return ({...element , items_count:element.items_count-1}) 
          }
          return element;
        });
        
        
        // if(this.collections.length==1 && this.collections[0]?.items_count==0) {
        //   this.is_empty_collection=true
        //   this.router.navigate(['/wishlist']);  
        // }
        // else {
        //   this.is_empty_collection=false
        // }
      }
    })

    this.route.queryParams.subscribe(params => {
      this.collectionList();
      if(params['collection_id']) {
        this.products=[];
        this.services=[];
        this.collection_id = params['collection_id'];
        this.show_products=true ;
        this.show_service=true ;
        this.wishlistShow(this.collection_id)
        if(this.tabGroup) {
          this.tabGroup.selectedIndex = 0;
          this.statusIndex=0
        }
        // this.collectionList();
      //  this.is_empty_collection=false
      }
      else {
        //  this.collections=[]
          this.products=[];
          this.services=[];
          // this.is_empty_collection=true
          timer(1500).subscribe(()=>{
            
            this.collections.forEach((collection:any) => {
              if(collection.tag_id==0) {
               this.collection_id = collection.id
              //  this.router.navigate(['/wishlist'], {queryParams: {collection_id:this.collection_id}});  
              this.wishlistShow(this.collection_id)
              } 
              // console.log("this.collection_id", this.collection_id)
            }) 
          })
      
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
  }
  
  wishlistShow(collection_id:number){
    this.spinner.show()
    this.service.collectionWishlist(collection_id).subscribe((res:any)=>{
    this.spinner.hide()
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
        // console.log("services",this.services)
          break ; 
        }
      }
    },(err:any)=>{
      this.spinner.hide()
    })
  }
 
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
      this.collections=this.collections.filter((element: any) => element.id != this.collection_id)
      this.collections.find((element: any , index:any) => { 
        if(element.tag_id == 0) {
        this.collection_id=element.id
        this.router.navigate(['wishlist'], {queryParams: {collection_id:this.collection_id}}) 
      }}) 

      //  if((this.collections.length==1) && this.collections[0]['items'].length==0) { // there is one default collection with no items 
      //   console.log("collectionList",res , this.is_empty_collection)
      //   this.is_empty_collection=true
      //   this.router.navigate(['/wishlist']);  
      //  }
      //  else {
      //   this.is_empty_collection=false
      //  }

    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
     
  }

  emptyCollection(){
    this.service.emptyCollection(this.collection_id).subscribe((res:any)=>{
  
      this.products=[]
      this.ready_made=[]
      this.unready_made=[]
      this.services=[]
     
      this.collections =this.collections.map((element: any , index:any) =>{ 
        if( element?.id == this.collection_id ) {
          return ({...element , items_count:0}) 
        }
        return element;
      });

      // if((this.collections.length==1) && this.collections[0]['items'].length==0) { // there is one default collection with no items 
      //   console.log("collectionList",res , this.is_empty_collection)
      //   this.is_empty_collection=true
      //   this.router.navigate(['/wishlist']);  
      //  }
      //  else {
      //   this.is_empty_collection=false
      //  }

    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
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
     
    
    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
  }

  // collectionList() {
  //   this.service.collectionShow().subscribe(
  //     (res: any) => {
  //       this.collections = res['data'];
  
  //       this.collection_name = this.collections.find((element: any, index: any) => {
  //         if (element?.id == this.collection_id && element?.tag_id == 0) {
  //           this.selectedIndex = index;
            
  //           return true;
  //         }
  //         return false;
  //       })?.name;
  
  //     },
  //     (err: any) => {
  //       this.snackBar.open(err.error.errors[0], 'Close', {
  //         duration: 5000,
  //         horizontalPosition: 'start',
  //         verticalPosition: 'bottom',
  //       });
  //     }
  //   );
  // }
  
  getCollectionWishlist(collection_id:number){
    this.service.collectionWishlist(collection_id).subscribe((res:any)=>{
    //  console.log("collectionWishlist",res)
    },(err:any)=>{
      this.snackBar.open(err.error.errors[0], 'Close', {
        duration:5000,
        horizontalPosition:'start',
        verticalPosition: 'bottom',
      })
    })
  }
 
  selectCollection(index: number , collection:any) {
    this.selectedIndex = index;
    this.collection_name=collection?.name;
    this.collection_id=collection?.id
     this.router.navigate(['wishlist'], {queryParams: {collection_id:this.collection_id}}).then(()=>{
     
    })
  }
}
