import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { OwlButtonsDirective } from '../../../../directives/owl-buttons.directive';
import { ProductComponent } from '../../../../shared/product/product.component';
 
@Component({
  selector: 'store-categories-products',
  standalone: true,
  imports: [CommonModule,RouterModule,CarouselModule,ProductComponent,OwlButtonsDirective],
  templateUrl: './store-categories-products.component.html',
  styleUrl: './store-categories-products.component.scss', 
 
})
export class StoreCategoriesProductsComponent implements OnInit {
  @ViewChild('owlCarousel') owlCarousel: any;
  owlCarouselInstance :any;
  @Input('data') data:any ;
  relativeProducts: OwlOptions = {
    rtl:false,
    loop: false,
    rewind: false,
    center:false,
    mouseDrag: false,
    touchDrag: true,
    pullDrag: false,
    margin:12,
    navSpeed: 700,
    navText: ['<img src="https://d1ycj7j4cqq4r8.cloudfront.net/20bd4ea61b53e89f4d8c6531d59f19ab.svg" />','<img src="https://d1ycj7j4cqq4r8.cloudfront.net/bbb447994b253bea1bb81b002e3413b2.svg" />'],
    dots: false,
    autoHeight: true,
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
        items: 5 
      },
    } 
  }
  constructor() {
    
  }

  ngOnInit(): void { 
    // console.log("data",this.data)
  }
  onOwlInit(owl: any) {
    this.owlCarouselInstance = owl;
 }
}
