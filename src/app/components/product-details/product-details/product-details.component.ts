import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VerticalGalleryComponent } from '../../../shared/vertical-gallery/vertical-gallery.component';
import { ActivatedRoute, NavigationEnd, NavigationExtras, NavigationStart, Router, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../shared/product/product.component';
import { ItemListsComponent } from '../item-lists/item-lists.component';
import { FilterService } from '../../../services/filter.service';
import { ReadMoreDescriptionComponent } from '../../../shared/read-more-description/read-more-description.component';
import { filter, timer } from 'rxjs';
import { UrlService } from '../../../services/url.service';
 
 
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,ReadMoreDescriptionComponent ,ProductComponent ,ItemListsComponent], 
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ProductDetailsComponent implements OnInit {
 public details:any;
 public feedBack:any ;
 public type:any= this.route.snapshot.params['type']
 public related_data:any=[]
 category_ids:any=[];
 public previousUrl:any;
 currentUrl:any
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
  
  constructor(private route:ActivatedRoute , private router:Router , private filter_service:FilterService,  private urlService:UrlService,private viewPortScroller:ViewportScroller  ){ 
    this.router.events.pipe(filter((event:any) => event instanceof NavigationEnd)).subscribe((event:NavigationEnd) => {
      this.previousUrl = this.currentUrl;
      this.currentUrl = event.url;
      this.urlService.setPreviousUrl(this.previousUrl);
      
    });
   
    // this.viewPortScroller.scrollToPosition([0, 0]);
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
   this.route.data.subscribe((res:any)=>{ 
      this.details= res?.data?.a?.data;
      this.feedBack=res?.data?.b?.data;
     
      if(this.details?.categories) {  
        this.category_ids =this.details?.categories.map((category:any)=>{
            return category?.id
        })   
        this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
      }
    })
  }

  ngOnInit(): void {
    
  }
  
  back(){
    // if(this.previousUrl?.includes('?')) {
    //   console.log("ifffff" )
    //   // this.router.navigateByUrl('some/route', {queryParams: myParamObject});
    // }else {
    //   console.log("elseeee" )
    //   this.router.navigateByUrl(this.previousUrl);
    // }
    console.log("previousUrl",this.previousUrl )
    this.router.navigateByUrl(this.previousUrl);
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
    })
  }
 
  goRelatedProduct(related_id:any ) {
    this.router.navigate(['/'+`${this.type}`,related_id])
     this.router.routeReuseStrategy.shouldReuseRoute = function () {
       return false;
     };
  }

  getAllRelatedProducts() {
    this.router.navigate(['/filter'], {queryParams: { 'category': this.category_ids[0]}});  
    this.filter_service.setRefreshTitle({title:'category',value:this.details?.categories[0]?.name })
  }
}
