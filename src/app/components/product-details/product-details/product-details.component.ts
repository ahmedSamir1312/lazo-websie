import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, Renderer2, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VerticalGalleryComponent } from '../../../shared/vertical-gallery/vertical-gallery.component';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../shared/product/product.component';
import { ItemListsComponent } from '../item-lists/item-lists.component';
import { DetailsService } from '../../../services/details.service';
import { FilterService } from '../../../services/filter.service';
import { filter, timer } from 'rxjs';
 
 
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,ProductComponent ,ItemListsComponent], 
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ProductDetailsComponent implements OnInit {
 public details:any;
 public feedBack:any ;
 public type:any= this.route.snapshot.params['type']
 public related_data:any=[]
//  public id:any= this.route.snapshot.params['id']
//  public lists:any=[
//   {id:200 , name_en:'list one' , is_multi_selectable:'1' , items:[{ id:1 ,name_en:'item name one ' , price:200} , {id:2 , name:'item name two ' , price:500} , {id:3 , name:'item name three ' , price:100}] } ,
//   {id:201 , name_en:'list two' , is_multi_selectable:'0' , items:[{id:4 ,name_en:'item name one ' , price:200} , {id:5 ,name:'item name two ' , price:500} , {id:6 ,name:'item name three ' , price:100}] } ,
//   {id:202 , name_en:'list three' , is_multi_selectable:'1' , items:[{id:7 ,name_en:'item name one ' , price:200} , {id:8 ,name:'item name two ' , price:500} , {id:9 ,name:'item name three ' , price:100}] } ,
//   {id:203 , name_en:'list two' , is_multi_selectable:'0' , items:[{id:10 ,name_en:'item name one ' , price:200} , {id:11 ,name:'item name two ' , price:500} , {id:12 ,name:'item name three ' , price:100}] } ,
// ]
//  public sizes:any= ['Small' , 'Medium' ,'Large'];
//  public categories:any= ['Category 1' , 'Category 2' , 'Category 3'];
//  public occasions:any= ['Occasion 1', 'Occasion  2'  , 'Occasion 3'];
 
 public product_arr:any = [ 
  {  name:'lazo test 1' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
  {  name:'lazo test 2' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
  {  name:'lazo test 3' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
  {  name:'lazo test 4' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
  {  name:'lazo test 5' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
  {  name:'lazo test 6' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
 ]
  
 ProductOptions: OwlOptions = {
  loop: true,
  center:false,
  mouseDrag: true,
  touchDrag: true,
  pullDrag: true,
  margin:12,
  navSpeed: 700,
  navText: ['<img src="https://d1ycj7j4cqq4r8.cloudfront.net/20bd4ea61b53e89f4d8c6531d59f19ab.svg" />','<img src="https://d1ycj7j4cqq4r8.cloudfront.net/bbb447994b253bea1bb81b002e3413b2.svg" />'],
  dots: false,
  autoHeight: true,
  autoWidth: true,
  nav: true ,
  responsive: {
    0: {
      items: 2
    },
    400: {
      items: 2
    },
    550: {
      items: 3
    },
    740: {
      items: 4
    },
    940: {
      items: 4
    },
    1200: {  
      items: 6 
    },
  } 
}

toogleShowText:boolean=false;
showMore:boolean=false;
category_ids:any=[];
 
@ViewChild('description') description!:ElementRef;
@ViewChild('descParent') descParent!:ElementRef;
  constructor(private route:ActivatedRoute , private router:Router , private service:DetailsService , private filter_service:FilterService , private renderer:Renderer2){ 
   this.route.data.subscribe((res:any)=>{ 
    this.details= res?.data?.a?.data;
    this.feedBack=res?.data?.b?.data;

    this.category_ids =this.details?.categories.map((category:any)=>{
        return category?.id
    })   
 
    this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
    // console.log("details",this.details)
    })
 
  }

  ngOnInit(): void {
   
  }
  
  ngAfterContentInit(){
   timer(100).subscribe(()=>{
      this.renderer.setStyle(this.descParent.nativeElement,'max-height', '50px' );
      this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'hidden' );
   
     if(this.description.nativeElement.clientHeight > this.descParent.nativeElement.clientHeight ) {
       // this.renderer.addClass(this.descParent.nativeElement,'vertical_overflow')
        this.showMore=true ;
        this.toogleShowText=true;
      } 
    })
    
    
  }

  readMore() {
    this.toogleShowText=!this.toogleShowText ;
 
     if(this.description.nativeElement.clientHeight > this.descParent.nativeElement.clientHeight && !this.toogleShowText) {
      this.renderer.setStyle(this.descParent.nativeElement,'max-height', 'initial' );
      this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'visible' );
    //  this.renderer.removeClass(this.descParent.nativeElement,'vertical_overflow')
    }
    else {
      this.renderer.setStyle(this.descParent.nativeElement,'max-height', '50px' );
      this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'hidden' ); 
    //  this.renderer.addClass(this.descParent.nativeElement,'vertical_overflow')
    }
  }
  
  relatedProducts(form:any){
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
     switch(this.type) {
      case 'product' : {
        this.related_data=res?.data?.products?.data;
        break ; 
      }
      case 'service' : {
        this.related_data=res?.data?.services?.data;
        break ; 
      }
     }
     //console.log("related_data",this.related_data)
    })
  }
 
  goRelatedProduct(related_id:any ) {
   // console.log("related",related_id)
    this.router.navigate(['/'+`${this.type}`,related_id])
     this.router.routeReuseStrategy.shouldReuseRoute = function () {
       return false;
     };
 
  }

  getAllRelatedProducts() {
    //console.log("category_ids",this.category_ids)
    this.router.navigate(['/filter'], {queryParams: { 'category': this.category_ids[0]}});  
    this.filter_service.setRefreshTitle({title:'category',value:this.details?.categories[0]?.name })
  }
}
