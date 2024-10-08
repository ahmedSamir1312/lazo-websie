import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../../shared/product/product.component';
 
@Component({
  selector: 'store-categories-products',
  standalone: true,
  imports: [CommonModule,RouterModule,CarouselModule,ProductComponent],
  templateUrl: './store-categories-products.component.html',
  styleUrl: './store-categories-products.component.scss', 
 
})
export class StoreCategoriesProductsComponent implements OnInit {
  @Input('data') data:any ;
  relativeProducts: OwlOptions = {
    // rtl:false,
    loop: false,
    rewind: true,
    center:false,
    autoWidth: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    margin:12,
    navSpeed: 700,
    navText: [' ',' '],
    dots: false,
    autoHeight: true,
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
  constructor() {
    
  }

  ngOnInit(): void { 
    // console.log("data",this.data)
  }

}
