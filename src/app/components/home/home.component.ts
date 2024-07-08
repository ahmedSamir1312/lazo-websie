import { Component } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
 

@Component({
  selector: 'app-home',
  standalone: true,
  imports:[CarouselModule], //CarouselModule
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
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
}
