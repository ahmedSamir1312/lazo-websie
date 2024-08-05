import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VerticalGalleryComponent } from '../../shared/vertical-gallery/vertical-gallery.component';
import { RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../shared/product/product.component';
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,ProductComponent], 
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  
 public type:any =  'product' //'service' ;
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

  construtor(){ 

  }

 
  ngOnInit(): void {
  
  }
 
}
