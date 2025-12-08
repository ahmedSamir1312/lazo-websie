import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { OwlButtonsDirective } from '../../../../directives/owl-buttons.directive';
import { PublicService } from '../../../../services/public.service';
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
  relativeProducts!: OwlOptions  ;
  public lang:any='en';
  constructor(public public_service:PublicService , private translate:TranslateService) {
    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        this.lang = lang;
        this.relativeProducts = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: true,
          autoHeight: true,
          autoWidth: true,
          nav: true,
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
      
      }
      else if(sessionStorage.getItem('lang')){
        this.lang = sessionStorage.getItem('lang');
        this.relativeProducts = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: true,
          autoHeight: true,
          autoWidth: true,
          nav: true,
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
      }
      else {
       this.lang= this.translate.getBrowserLang() || 'en';
        
       this.relativeProducts = {
        rtl:(this.lang=='en') ? false : true ,
        loop: false,
        rewind: false,
        mouseDrag: true,
        touchDrag: true,
        pullDrag: true,
        navSpeed: 700,
        navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        dots: true,
        autoHeight: true,
        autoWidth: true,
        nav: true,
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
       
      }
     
    })
  }

  ngOnInit(): void { 
    // console.log("data",this.data)
  }
  onOwlInit(owl: any) {
    this.owlCarouselInstance = owl;
 }
}
