import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarouselModule } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-vertical-gallery',
  standalone: true,
  imports: [ CarouselModule ,CommonModule, FormsModule],
  templateUrl: './vertical-gallery.component.html',
  styleUrl: './vertical-gallery.component.scss'
})
export class VerticalGalleryComponent  implements OnInit{
  @Input('data') data:any ;
  sliderOptions: any = {
    loop: false,
    margin:12,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    lazyLoad: false,
    autoplay: true,
    slideTransition: "linear",
    smartSpeed: 500,
    navText: ["", ""],
    nav: false,
    responsive:{
        0:{
            items:1,
        },
    }
  };
 
  addedWishlist:boolean=true;
  startPosition: number = 0;
  productImages :any=[]
//  = [ 
//     {imagePath: 'assets/test/rectangle.svg'},
//     {imagePath: 'assets/test/rectangle2.svg'},
//     {imagePath: 'assets/test/rectangle.svg'},
//     {imagePath: 'assets/test/rectangle2.svg'},
//     {imagePath: 'assets/test/rectangle.svg'},
//     {imagePath: 'assets/test/rectangle2.svg'},
// ]  

  constructor() {
  }

  ngOnInit(): void {
    this.productImages=this.data
  }
  
  changeimage(image: any){
    this.startPosition = image;
  }

  isDragging(e:any){
    this.startPosition = e.data.startPosition
  }
}
