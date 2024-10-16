import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
 
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
 
import { ItemListsComponent } from '../item-lists/item-lists.component';
 
import { filter} from 'rxjs';
import { VerticalGalleryComponent } from '../../../../shared/vertical-gallery/vertical-gallery.component';
import { ReadMoreDescriptionComponent } from '../../../../shared/read-more-description/read-more-description.component';
import { ProductComponent } from '../../../../shared/product/product.component';
import { UrlService } from '../../../../services/url.service';
import { FilterService } from '../../../../services/filter.service';
import { DetailsService } from '../../../../services/details.service';
import { CartService } from '../../../../services/cart.service';
 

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
 public id:any= this.route.snapshot.params['id']
 public type:any= this.route.snapshot.params['type']
 public related_data:any=[]
 public category_ids:any=[];
 public previousUrl:any;
 public currentUrl:any
 
//  public product_arr:any = [ 
//   {  name:'lazo test 1' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//   {  name:'lazo test 2' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//   {  name:'lazo test 3' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//   {  name:'lazo test 4' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//   {  name:'lazo test 5' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//   {  name:'lazo test 6' , imagePath:'assets/no-image.svg' ,price:'100' ,ratings_count:2 , overall_rating:200 } ,
//  ]
  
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
  
  constructor(private route:ActivatedRoute , private cart:CartService, private router:Router , private filter_service:FilterService,  private urlService:UrlService,private viewPortScroller:ViewportScroller  ){ 
   
    this.router.events.pipe(filter((event:any) => event instanceof NavigationEnd)).subscribe((event:NavigationEnd) => {
      this.previousUrl = this.currentUrl;
      this.currentUrl = event.url;
      this.urlService.setPreviousUrl(this.previousUrl);
    });
     
    // switch(this.type) {
    //   case 'product': {
    //     this.details_service.productDetails(this.id).subscribe((res:any)=>{
    //       console.log("details",res?.data)
    //       this.details=res?.data 
    //     })
    //    break ;
    //   }
    //   case 'service': {
    //     this.details_service.serviceDetails(this.id).subscribe((res:any)=>{
    //       this.details=res?.data 
    //     })
    //    break ;
    //   }
    // }

   
    // if(this.details?.categories) {  
    //   this.category_ids =this.details?.categories.map((category:any)=>{
    //       return category?.id
    //   })   
    //   this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
    //}
      

   this.route.data.subscribe((res:any)=>{ 
       this.details= res?.data?.a?.data;
      this.feedBack=res?.data?.b?.data;
      console.log("details",this.details)
      if(this.details?.categories) {  
        this.category_ids =this.details?.categories.map((category:any)=>{
            return category?.id
        })   
        this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
      }
   })
    this.cart.setRefreshSelectedList({list:{} , in_cart:this.details?.in_cart}) // to confirm empty lists 
  }


  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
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
    //console.log("previousUrl",this.previousUrl )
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
 
  getAllRelatedProducts() {
    this.router.navigate(['/filter'], {queryParams: { 'category': this.category_ids[0]}});  
    this.filter_service.setRefreshTitle({title:'category',value:this.details?.categories[0]?.name })
  }
}
