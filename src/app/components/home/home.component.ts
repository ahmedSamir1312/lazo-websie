import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CategoryComponent } from '../category/category.component';
import { ProductComponent } from '../../shared/product/product.component';
import { OccasionsComponent } from '../occasions/occasions.component';
 

@Component({
  selector: 'app-home',
  standalone: true,
  imports:[CarouselModule ,ProductComponent ,CategoryComponent , OccasionsComponent],   
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit{

  slidesStore:any = [
    {path:'assets/main_banner.svg' ,id:'1' ,alt:'1' ,title:'test'} ,
    {path:'assets/main_banner.svg' ,id:'2' ,alt:'2',title:'test'} ,
    {path:'assets/main_banner.svg' ,id:'3' ,alt:'3',title:'test'} ,
    
  ]

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    
    navSpeed: 700,
    navText: ['',''],
    dots: true,
    autoHeight: true,
    autoWidth: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 1,
      }
    },
    nav: false
  }
 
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

  SellerOptions: OwlOptions = {
    loop: true,
    center:false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    margin:12,
    navSpeed: 700,
    navText: [' ',' '],
    dots: false,
    autoHeight: true,
    autoWidth: true,
    nav: false ,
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
        items: 5 
      },
    } 
  }
 
  product_arr:any = [
    {name:'Item 1',price:100 ,price_after_discount:50 ,rate:5 ,number_orders:400 ,path:'assets/test/test_img1.svg' ,id:'1' ,alt:'1' ,title:'test1'} ,
    {name:'Item 2',price:300 ,price_after_discount:190 ,rate:3 ,number_orders:700 , path:'assets/test/test_img2.svg' ,id:'2' ,alt:'2',title:'test2'} ,
    {name:'Item 3',price:500 ,price_after_discount:380 ,rate:2 ,number_orders:500 ,path:'assets/test/test_img3.svg' ,id:'3' ,alt:'3',title:'test3'} ,
    {name:'Item 4',price:700 ,price_after_discount:590 ,rate:4 ,number_orders:300 ,path:'assets/test/test_img4.png' ,id:'4' ,alt:'4',title:'test4'} ,
    {name:'Item 5',price:350 ,price_after_discount:250 ,rate:5 ,number_orders:100 ,path:'assets/test/test_img5.svg' ,id:'5' ,alt:'5',title:'test5'} ,
    {name:'Item 6',price:150 ,price_after_discount:100 ,rate:1 ,number_orders:200 ,path:'assets/test/test_img6.svg' ,id:'6' ,alt:'6',title:'test6'} , 
  ]

  seller_arr:any = [
    {name:'Item 1', path:'assets/test/seller/seller_img1.svg' ,rate:4 ,id:'1' ,alt:'1' ,title:'test1'} ,
    {name:'Item 2', path:'assets/test/seller/seller_img2.svg'  ,rate:3,id:'2' ,alt:'2',title:'test2'} ,
    {name:'Item 3', path:'assets/test/seller/seller_img3.svg'  ,rate:3,id:'3' ,alt:'3',title:'test3'} ,
    {name:'Item 4', path:'assets/test/seller/seller_img3.svg'  ,rate:3,id:'4' ,alt:'4',title:'test4'} ,
    {name:'Item 5', path:'assets/test/seller/seller_img2.svg' ,rate:3 ,id:'5' ,alt:'5',title:'test5'} ,
    {name:'Item 6', path:'assets/test/seller/seller_img2.svg' ,rate:3 ,id:'6' ,alt:'6',title:'test6'} , 
  ]

   
  constructor() {}
  ngOnInit(): void {
   
  }
 
}
