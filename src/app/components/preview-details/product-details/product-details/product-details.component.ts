import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ItemListsComponent } from '../item-lists/item-lists.component';
import { filter, forkJoin} from 'rxjs';
import { VerticalGalleryComponent } from '../../../../shared/vertical-gallery/vertical-gallery.component';
// import { ReadMoreDescriptionComponent } from '../../../../shared/read-more-description/read-more-description.component';
import { ProductComponent } from '../../../../shared/product/product.component';
import { UrlService } from '../../../../services/url.service';
import { FilterService } from '../../../../services/filter.service';
import { DetailsService } from '../../../../services/details.service';
import { CartService } from '../../../../services/cart.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PublicService } from '../../../../services/public.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { LazyBackgroundDirective } from '../../../../directives/lazy-background.directive';
import { ProductDetailsPlaceholderComponent } from '../../../../shared/product-details-placeholder/product-details-placeholder.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { OwlButtonsDirective } from '../../../../directives/owl-buttons.directive';
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,TranslateModule ,OwlButtonsDirective,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,LazyBackgroundDirective ,ProductDetailsPlaceholderComponent ,ProductComponent ,ItemListsComponent], 
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ProductDetailsComponent implements OnInit {
 public details!:any ;
 public feedBack:any ;
 public id:any= this.route.snapshot.params['id']
 public type:any= this.route.snapshot.params['type']
 public related_data:any=[]
 public category_ids:any=[];
 public previousUrl:any;
 public currentUrl:any
 public lang:any='en';
 show_hint:boolean=false;
 selected_data:any=null;
 quantityParam:any;
 isMobile:boolean=false;  

 ProductOptions!: OwlOptions  
 customOptions!: OwlOptions  ;
 
  constructor(private route:ActivatedRoute , private observer:BreakpointObserver ,private public_service:PublicService,private service:DetailsService , private cart:CartService, private router:Router , private filter_service:FilterService,  private urlService:UrlService,private viewPortScroller:ViewportScroller ,private spinner:NgxSpinnerService , private translate:TranslateService  ){ 
    this.observer.observe([Breakpoints.XSmall] ).subscribe((screenSizes: any) => { //['(max-width:800px)'] // , Breakpoints.Small , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge 
      if (screenSizes.matches) { 
        if (screenSizes.breakpoints[Breakpoints.XSmall] ) {  //  mobile and tablet 
          this.isMobile=true;
        } 
      }
      else {
        this.isMobile=false;
      }
    })
    
    this.route.queryParams.subscribe(params => {
      this.quantityParam = params['quantity']; // Replace 'myParam' with your parameter name
     // console.log('Query param:', this.quantityParam);
    });

    this.router.events.pipe(filter((event:any) => event instanceof NavigationEnd)).subscribe((event:NavigationEnd) => {
      this.previousUrl = this.currentUrl;
      this.currentUrl = event.url;
      this.urlService.setPreviousUrl(this.previousUrl);
    });
    
    switch(this.type) {
      case 'product': {
        this.spinner.show();
      
        const details$ = this.service.productDetails(this.id);
        const reviews$ = this.service.productReviews(this.id);
      
        forkJoin([details$, reviews$]).subscribe({
          next: ([detailsRes, reviewsRes]: any[]) => {
            this.spinner.hide();
      
            this.details = detailsRes?.data;
            this.details.in_cart = !!this.quantityParam;
      
            this.cart.setRefreshSelectedList({
              list: {},
              in_cart: this.details?.in_cart,
              id: this.details?.id
            });
      
            if (this.details?.categories) {
              this.category_ids = this.details.categories.map((category: any) => category.id);
      
              const relatedType = this.type === 'product' ? 'products' : 'services';
              this.relatedProducts({
                categories_ids: this.category_ids,
                form_web: 1,
                type: relatedType
              });
            }
      
            this.feedBack = reviewsRes?.data;
            // console.log('productReviews', this.feedBack?.ratings);
          },
          error: (err) => {
            this.spinner.hide();
            // console.error('Error fetching product data', err);
          }
        });
        break;
      }
      
      case 'service': {
        this.spinner.show();
      
        const details$= this.service.serviceDetails(this.id);
        const reviews$= this.service.serviceReviews(this.id);
      
        forkJoin([details$, reviews$]).subscribe({
          next: ([detailsRes  , reviewsRes]: any[]) => {
            this.spinner.hide(); 
       
            this.details = detailsRes?.data;
            this.details.in_cart = !!this.quantityParam;
            this.cart.setRefreshSelectedList({
              list: {},
              in_cart: this.details?.in_cart,
              id: this.details?.id
            });
      
            if (this.details?.categories) {
              this.category_ids = this.details.categories.map((c: any) => c?.id);
              const relatedType = this.type === 'product' ? 'products' : 'services';
      
              this.relatedProducts({
                categories_ids: this.category_ids,
                form_web: 1,
                type: relatedType
              });
            }
      
            this.feedBack = reviewsRes?.data;
            //console.log("serviceReviews", this.feedBack?.ratings);
          },
          error: (err:any) => {
            this.spinner.hide();
            console.error('Error loading service data', err);
          }
        });
      
        break;
      }
      
    }
     
    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        this.lang = lang;
        this.customOptions = {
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
              items: 1,
            },
            600: {
              items: 1,
            },
            1000: {
              items: 1,
            }
          }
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
              items: 6 
            },
          } 
          
        }
       
      }
      else if(sessionStorage.getItem('lang')){
        this.lang = sessionStorage.getItem('lang');
        this.customOptions = {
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
          nav: true,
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
              items: 6 
            },
          } 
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
        navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        dots: true,
        autoHeight: true,
        autoWidth: true,
        nav: true,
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
        }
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
          nav: true,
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
          }   
        }
       
      }
     
    })
  //  this.cart.getRefreshEditedList().subscribe((res:any)=>{ 
  //   if(res.length!=0){
  //     this.selected_data=res
  //   }else {
  //     this.selected_data=[]
  //   }
    
    // console.log("selected_data", this.selected_data)

    // if(this.quantityParam) {
    //  this.selected_data=res.list
    // }else {
    //   this.selected_data=[]
    // }
  //  }) 
  }
 
  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }

  ngOnInit(): void {
  }
  
  back(){
   this.router.navigateByUrl(this.previousUrl);
  }

  relatedProducts(form:any){
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
     switch(this.type) {
      case 'product' : {
        this.related_data=res?.data?.products?.data;
        break ; 
      }
      case 'service' : {
        this.related_data=res?.data?.services?.data;
        break ; 
      }
     }

     if(this.related_data.length <6) {
      this.ProductOptions = {
      ...this.ProductOptions,
      navText:['',''] ,
      dots:false,
      nav :false,
      loop:false,
      rewind:false,
     }
    }
    })
  }
 
  getAllRelatedProducts() {
    this.router.navigate(['/filter'], {queryParams: { 'category': this.category_ids[0]}});  
    this.filter_service.setRefreshTitle({title:'category',value:this.details?.categories[0]?.name })
  }

  goStore(type:any,provider_id:any){
    this.router.navigate(['/store',(type=='product'? 0 : 1) ,provider_id]).then(()=>{
      window.scrollTo({
        top:  0,
        behavior: 'smooth',
      }) ;
    })
    
  }
 
  @ViewChild('review', { static: false }) review!: ElementRef;
  scrollToSection(): void {
    this.review.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }

   viewStoreDetails(item:any) {
    let type ;
    // "products_count": 52, 
    // "services_count": 23  
    // "providers_count": 5
    if(item?.products_count!=0 && item?.services_count!=0){ //start from product
      type=0
    }
    else if(item?.products_count==0 && item?.services_count!=0){ //start from service
      type=1
    }
    else if(item?.products_count!=0 && item?.services_count==0){//start from product
      type=0
    }
    else if(item?.products_count==0 && item?.services_count==0){//start from product
      type=2
    }
    this.router.navigate(['/store',type,item?.id]).then(()=>{
      window.scrollTo({
        top:  0,
        behavior: 'smooth',
      }) ;
    })
  }
 
}
