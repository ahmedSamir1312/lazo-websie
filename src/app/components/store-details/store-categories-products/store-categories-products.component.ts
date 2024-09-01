import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../shared/product/product.component';

@Component({
  selector: 'store-categories-products',
  standalone: true,
  imports: [CommonModule,RouterModule,CarouselModule,ProductComponent],
  templateUrl: './store-categories-products.component.html',
  styleUrl: './store-categories-products.component.scss', 
 
})
export class StoreCategoriesProductsComponent implements OnInit {
  @Input('data') data:any ;
 
  constructor() {
    
  }

  ngOnInit(): void { 
    console.log("StoreCategoriesProductsComponent",this.data)
  }

}
