import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { map } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { TopService } from '../../../services/top.service';
import { CommonModule } from '@angular/common';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { OwlButtonsDirective } from '../../../directives/owl-buttons.directive';
import { PreventClickDragDirective } from '../../../directives/prevent-click-drag.directive';
import { BreakpointObserver } from '@angular/cdk/layout';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; 
@Component({
  selector: 'mobile-categorty-occasion', 
  standalone: true,
  imports: [HttpClientModule ,RouterModule ,CarouselModule,CommonModule ,TranslateModule ,PreventClickDragDirective ,OwlButtonsDirective ],
  templateUrl: './mobile-categorty-occasion.component.html',
  styleUrl: './mobile-categorty-occasion.component.scss'
})
export class MobileCategortyOccasionComponent implements OnInit { 
  @ViewChild('owlCarousel') owlCarousel: any;
  // owlCarouselInstance :any;
  categories:any=[];
  smallCategories:any=[]
  occasions:any=[];
  searchText:any;
  @Input('type') type:any ;
  mob_toggle:boolean=false;
  ProductOptions!: OwlOptions  ;
  lang:any='en';
  constructor(private public_service:PublicService , private translate:TranslateService , private filter_service:FilterService ,private top_service:TopService , private router:Router , private observer:BreakpointObserver) {
    this.observer.observe(['(max-width:800px)']).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
       this.mob_toggle=true
      } else {
       this.mob_toggle=false
      }
    });


    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        this.lang= lang 
        this.ProductOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
            },
            740: {
              items: 4,
              stagePadding: 50 
           
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }
      else if(sessionStorage.getItem('lang')) {
       this.lang= sessionStorage.getItem('lang');
        this.ProductOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
          
            },
            740: {
              items: 4,
              stagePadding: 50 
          
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }else{
        this.lang= this.translate.getBrowserLang() || 'en';
        this.ProductOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
          autoWidth: true,
          nav: true ,
          items:2,
          // stagePadding: 50,
          responsive: {
            0: {
              items:2,
            
            },
            400: {
              items:2,
              
            },
            550: {
              items: 3,
          
            },
            740: {
              items: 4,
              stagePadding: 50 
          
            },
            940: {
              items: 4
            },
            1200: {  
              items: 6 
            },
          } 
        }
      }

      this.categoryList();
      this.occasionsList();
      
    })
  }
  ngOnInit(): void {

   this.categoryList();
   this.occasionsList();
 
   this.top_service.getPublicSearchRefresh().subscribe((res:any)=>{
   // console.log("toppp",res)
    if(res){
      this.searchText=res
    }else {
      this.searchText=''
    }
   })
  
  }
 
  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
      this.smallCategories = this.convertTo2DArray(this.categories, 2);
     // console.log("smallCategories",this.smallCategories)
    })
  }
  
  filterCategoryHomePage(event:any , category:any) {
       
    if (this.isDragging ) {
      event.preventDefault(); 
    }
    else {
    this.top_service.setPublicSearchRefresh(null);
    this.filter_service.setRefreshTitle({title:'category',value:category?.name_en })
    this.router.navigate(['/filter'], {queryParams: { 'category': category?.id}}); 
    sessionStorage.setItem('SubSelectedForm',JSON.stringify({ categories_ids:[category] })||'{}')
    }
    this.isDragging = false; 
  }

  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    // console.log("homeOccasions",this.occasions)
    })
  }

  filterOccaionHomePage(event:MouseEvent , occasion :any  ){
    if (this.isDragging ) {
      event.preventDefault(); 
    }
    else {
      this.top_service.setPublicSearchRefresh(null);
      this.filter_service.setRefreshTitle({title:'occasion',value:occasion?.name_en })
      this.router.navigate(['/filter'], {queryParams: { 'occasion': occasion?.id } }) 
      sessionStorage.setItem('SubSelectedForm',JSON.stringify({ occasions_ids:[occasion] })||'{}')
    }
    this.isDragging = false; 
  }
  
  
  convertTo2DArray(arr:any, size:any) {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));  // Slice the array to get smaller arrays
    }
    return result;
  }
 
  private isDragging = false; 
  onDragCheck(isDragging: any) {
   this.isDragging = isDragging; 
  }

  @ViewChild('owlElement', { static: false }) owlElement:any;
  checkCarousel(event: any) {
    // const currentIndex = event.startPosition;
    // const totalItems = event.slides.length;

    // this.disablePrev = currentIndex === 0;
 
    // this.disableNext = currentIndex > totalItems - event.slides.length;
 
   
  }

}
