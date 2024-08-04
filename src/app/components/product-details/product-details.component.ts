import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarouselModule } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CarouselModule ,CommonModule, FormsModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  productImages = [ 
  {url: 'assets/images/produit1.jpg'},
  {url: 'assets/images/produit2.jpg'},
  {url: 'assets/images/produit3.jpg'}]


  public selectedImage!:any;
  imageSize = 430;  
  construtor(){ 

  }

  changeimage(image: string){
    this.selectedImage = image;
  }
  ngOnInit(): void {
  
  }

}
