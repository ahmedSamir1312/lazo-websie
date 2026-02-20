import { ChangeDetectorRef, Component, ElementRef, OnInit,  ViewChild, ViewEncapsulation } from '@angular/core';
import {  RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductComponent } from '../../../shared/product/product.component';
import { map, timer } from 'rxjs';
import { PublicService } from '../../../services/public.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { EmptyProductComponent } from '../../../shared/empty-product/empty-product.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MobileCategortyOccasionComponent } from '../mobile-categorty-occasion/mobile-categorty-occasion.component';
import { BreakpointObserver } from '@angular/cdk/layout';
import { NgxSpinnerService } from 'ngx-spinner';
import { LazyBackgroundDirective } from '../../../directives/lazy-background.directive';
import Aos from 'aos';
 
 
@Component({  
  selector: 'app-home-page', 
  standalone: true,
  imports:[HttpClientModule , TranslateModule,  RouterModule ,CommonModule, CarouselModule ,ProductComponent,LazyBackgroundDirective,EmptyProductComponent , MobileCategortyOccasionComponent ],    
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HomePageComponent implements OnInit {
  @ViewChild('animate',{static:false}) animate!: ElementRef;

  mob_toggle:boolean=false;
  lang:any='en';
  parentSlideDisabled = false;
  slidesStore:any = [
    {path:'assets/main_banner.svg' ,id:'1' ,alt:'1' ,title:'test'} ,
    {path:'assets/main_banner.svg' ,id:'2' ,alt:'2',title:'test'} ,
    {path:'assets/main_banner.svg' ,id:'3' ,alt:'3',title:'test'} ,
  ]
 
  customOptions !: OwlOptions ;
 
  ProductOptions!: OwlOptions ;

  SellerOptions!: OwlOptions ;
  city_id=null;
  banners_arr:any=[];
  public seller_arr:any=[];
  public product_arr:any=[];
  public service_arr:any=[];
  public list_show:boolean=false ;
  disablePrev = true; // Initially disable the "Previous" button
  disableNext = false;

  constructor(private public_service:PublicService , private cdRef: ChangeDetectorRef ,private spinner:NgxSpinnerService, public element:ElementRef ,private translate:TranslateService ,private observer: BreakpointObserver) {  
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
    if(Object.keys(selected_countries).length==0) {  
      this.city_id=selected_countries?.city_id  
    }

    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
    
    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        this.lang=lang;
        this.customOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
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
       
        this.ProductOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          mouseDrag:false, 
          touchDrag: true, 
          pullDrag:false, 
          margin:10,
          navSpeed: 700,
          dots: false,
          autoHeight: true,
          autoWidth: true,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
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
          } ,
          nav: true  
        }
      
        this.SellerOptions  = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          autoWidth: true,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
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
          },
          nav: true ,
        }
      }
      else if(sessionStorage.getItem('lang')){
        this.lang= sessionStorage.getItem('lang');
        this.customOptions = {
          rtl:(this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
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

        this.ProductOptions = {
          rtl: (this.lang=='en') ? false : true ,
          loop:false,
          rewind:false,
          center:false,
          mouseDrag:false, 
          touchDrag: true, 
          pullDrag:false, 
          margin:10,
          navSpeed: 700,
          dots: false,
          autoHeight: true,
          autoWidth: true,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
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
          } ,
          nav: true  
        }
      
        this.SellerOptions  = {
          rtl: (this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          autoWidth: true,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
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
          },
          nav: true ,
        }
      }
      else {
       this.lang= this.translate.getBrowserLang() || 'en';
        
       this.customOptions = {
        rtl:(this.lang=='en') ? false : true ,
        loop: false,
        rewind: false,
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

        this.ProductOptions = {
          rtl: (this.lang=='en') ? false : true ,
          loop:false,
          rewind:false,
          center:false,
          mouseDrag:false, 
          touchDrag: true, 
          pullDrag:false, 
          margin:10,
          navSpeed: 700,
          dots: false,
          autoHeight: true,
          autoWidth: true,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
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
          } ,
          nav: true  
        }
      
        this.SellerOptions  = {
          rtl: (this.lang=='en') ? false : true ,
          loop: false,
          rewind: false,
          center:false,
          autoWidth: true,
          mouseDrag: true,
          touchDrag: true,
          pullDrag: true,
          margin:12,
          navSpeed: 700,
          navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
          dots: false,
          autoHeight: true,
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
          },
          nav: true ,
        }
      }
      this.homeBanners();
      this.topSeller();
      this.topProducts();
      this.topServices();
    })

    this.public_service.getPublicHomeRefresh().subscribe((res:any)=>{
     if(Object.keys(res).length!=0) {
      this.product_arr= res['data']?.top_rated_products;
      this.service_arr=res['data']?.top_rated_services;
     }
    })
     
    this.observer.observe(['(max-width:800px)']).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
       this.mob_toggle=true
      } else {
       this.mob_toggle=false
      }
   
    });
    

// const openai = new OpenAI();

//  const image =   openai.images.generate({ prompt: "A cute baby sea otter" });

//  console.log("imageimageimage",image )
   this.public_service.getCountriesRefresh().subscribe((data:any)=>{
     if(data) {
      this.list_show=true;
      this.public_service.Home().subscribe((res:any)=>{
      this.list_show=false;
      //console.log("topHomeData" ,res)
      this.product_arr=res?.data['top_rated_products']
      this.service_arr=res?.data['top_rated_services']
      this.seller_arr=res?.data['top_rated_providers']
    },(err:any)=>{
       this.list_show=false;
    })
    }
    })
  }
  
  ngOnInit(): void {
   Aos.init();  
 
  }

  ngAfterViewInit() {
    this.cdRef.detectChanges();
  }
  
  @ViewChild('owlElement', { static: false }) owlElement:any;
  handleParentSlide(disable: boolean) {
    this.parentSlideDisabled =disable
    if (this.parentSlideDisabled) {
      this.ProductOptions.mouseDrag=false;
      this.ProductOptions.touchDrag=false;
      this.ProductOptions.pullDrag= false;
    }
    this.cdRef.detectChanges();
    timer(100).subscribe(() => {
      // التأكد من إعادة تهيئة الكاروسيل بعد التغييرات
      if (this.owlElement) {
        this.owlElement.refresh();
      }
    });
  }
 
  homeBanners(){
    this.public_service.homeBanners.pipe(map((response:any)=>response)).subscribe((banners:any)=>{
      this.banners_arr=banners ;
    })
  }

  // topHomeData() {
  //  this.list_show=true;
   
  //   this.public_service.Home().subscribe((res:any)=>{
  //     this.list_show=false;
  //     // console.log("topHomeData" ,res)
  //     this.product_arr=res?.data['top_rated_products']
  //     this.service_arr=res?.data['top_rated_services']
  //     this.seller_arr=res?.data['top_rated_providers']
  //   })
  // }
  
  topProducts(){
    this.public_service.homeTopRatedProducts.pipe(map((response:any)=>response)).subscribe((products:any)=>{
      this.product_arr=products;
    //  console.log("homeTopRatedProducts",this.product_arr)
    })
  }

  topServices(){
    this.public_service.homeTopRatedServices.pipe(map((response:any)=>response)).subscribe((services:any)=>{
      this.service_arr=services;
     // console.log("homeTopRatedServices",this.service_arr)
    })
  }

  topSeller(){
    this.public_service.homeTopRatedProviders.pipe(map((response:any)=>response)).subscribe((sellers:any)=>{
      this.seller_arr=sellers;
     // console.log("homeTopRatedProviders",this.seller_arr)
    })
  }
 
  checkCarousel(event: any) {
    // const currentIndex = event.startPosition;
    // const totalItems = event.slides.length;

    // this.disablePrev = currentIndex === 0;
 
    // this.disableNext = currentIndex > totalItems - event.slides.length;
 
   
  }

  // Method to trigger Previous slide
  // This method will trigger the "next" navigation
   triggerNext() {
    // if (this.owlElement) {
    //   this.owlElement.next(); // Programmatically go to next slide
    // }
  }

  // This method will trigger the "previous" navigation
  triggerPrev() {
    // if (this.owlElement) {
    //   this.owlElement.prev(); // Programmatically go to previous slide
    // }
  }
 
}