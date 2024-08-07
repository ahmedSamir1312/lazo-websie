import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VerticalGalleryComponent } from '../../../shared/vertical-gallery/vertical-gallery.component';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../shared/product/product.component';
import { ItemListsComponent } from '../item-lists/item-lists.component';
import { DetailsService } from '../../../services/details.service';
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,ProductComponent ,ItemListsComponent], 
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
 public details:any;
 public type:any= this.route.snapshot.params['type']
 public  id:any= this.route.snapshot.params['id']
 public lists:any=[
  {id:200 , name_en:'list one' , is_multi_selectable:'1' , items:[{ id:1 ,name_en:'item name one ' , price:200} , {id:2 , name:'item name two ' , price:500} , {id:3 , name:'item name three ' , price:100}] } ,
  {id:201 , name_en:'list two' , is_multi_selectable:'0' , items:[{id:4 ,name_en:'item name one ' , price:200} , {id:5 ,name:'item name two ' , price:500} , {id:6 ,name:'item name three ' , price:100}] } ,
  {id:202 , name_en:'list three' , is_multi_selectable:'1' , items:[{id:7 ,name_en:'item name one ' , price:200} , {id:8 ,name:'item name two ' , price:500} , {id:9 ,name:'item name three ' , price:100}] } ,
  {id:203 , name_en:'list two' , is_multi_selectable:'0' , items:[{id:10 ,name_en:'item name one ' , price:200} , {id:11 ,name:'item name two ' , price:500} , {id:12 ,name:'item name three ' , price:100}] } ,
]
 public sizes:any= ['Small' , 'Medium' ,'Large'];
 public categories:any= ['Category 1' , 'Category 2' , 'Category 3'];
 public occasions:any= ['Occasion 1', 'Occasion  2'  , 'Occasion 3'];
 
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

  constructor(private route:ActivatedRoute , private service:DetailsService){ 

  }

 
  ngOnInit(): void {
   this.Details(this.type , this.id )
  }
 
  Details(type:any ,id:any) {
    switch(type) {
      case 'product' : {
        this.service.productDetails(id).subscribe((res:any)=>{
          this.details=res?.data
          console.log("product details",this.details)
        })
        break ;
      }
      case 'service' : {
        this.service.serviceDetails(id).subscribe((res:any)=>{
          this.details=res?.data
          console.log("service details",this.details)
        })
        break ;
      }
    }
   
  }
}
