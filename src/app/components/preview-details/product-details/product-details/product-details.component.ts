import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { RatingReviewComponent } from '../rating-review/rating-review.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ItemListsComponent } from '../item-lists/item-lists.component';
import { filter} from 'rxjs';
import { VerticalGalleryComponent } from '../../../../shared/vertical-gallery/vertical-gallery.component';
import { ReadMoreDescriptionComponent } from '../../../../shared/read-more-description/read-more-description.component';
import { ProductComponent } from '../../../../shared/product/product.component';
import { UrlService } from '../../../../services/url.service';
import { FilterService } from '../../../../services/filter.service';
import { DetailsService } from '../../../../services/details.service';
import { CartService } from '../../../../services/cart.service';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../../../services/public.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { LazyBackgroundDirective } from '../../../../directives/lazy-background.directive';
import { ProductDetailsPlaceholderComponent } from '../../../../shared/product-details-placeholder/product-details-placeholder.component';
import { NgxSpinnerService } from 'ngx-spinner';
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule,RouterModule ,TranslateModule ,CarouselModule,FormsModule ,VerticalGalleryComponent ,RatingReviewComponent ,LazyBackgroundDirective,ReadMoreDescriptionComponent ,ProductDetailsPlaceholderComponent ,ProductComponent ,ItemListsComponent], 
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
 show_hint:boolean=false
 selected_data:any=null
 ProductOptions: OwlOptions = {
  rtl:false,
  loop: false,
  rewind: false,
  center:false,
  mouseDrag: false,
  touchDrag: true,
  pullDrag: false,
  margin:12,
  navSpeed: 700,
  navText:['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
  dots: false,
  autoHeight: true,
  autoWidth: true,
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
      items: 6 
    },
  } 
 }
 quantityParam:any;
 isMobile:boolean=false;  
 customOptions: OwlOptions = {
  rtl:false,
  loop: false,
  rewind: true,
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
 
  constructor(private route:ActivatedRoute , private observer:BreakpointObserver ,private public_service:PublicService,private service:DetailsService , private cart:CartService, private router:Router , private filter_service:FilterService,  private urlService:UrlService,private viewPortScroller:ViewportScroller ,private spinner:NgxSpinnerService   ){ 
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
      case 'product' : {
        this.spinner.show()
        this.service.productDetails(this.id).subscribe((res:any)=>{
          this.details= res?.data  ;
          this.spinner.hide()
          // console.log("details",this.details)
          this.details.in_cart= this.quantityParam ?true:false;
          this.cart.setRefreshSelectedList({list:{} , in_cart:this.details?.in_cart , id:this.details?.id  }) // to confirm empty lists 
         //console.log("details",res?.data)
          if(this.details?.categories) {  
            this.category_ids =this.details?.categories.map((category:any)=>{
                return category?.id
            })   
            this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
          }
        },(err:any)=>{
          this.spinner.hide()
        })
        break ;
      };
      case 'service' : {
        this.spinner.show()
        this.service.serviceDetails(this.id).subscribe((res:any)=>{
          this.spinner.hide()
          this.details= res?.data  ;
          // console.log("details",this.details)
          this.details.in_cart= this.quantityParam ?true:false;
          this.cart.setRefreshSelectedList({list:{} , in_cart:this.details?.in_cart , id:this.details?.id  }) // to confirm empty lists 
         // console.log("details",res?.data)
          if(this.details?.categories) {  
            this.category_ids =this.details?.categories.map((category:any)=>{
                return category?.id
            })   
            this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
          }
        },(err:any)=>{
          this.spinner.hide()
        })
        break ;
      };
    }
      
    this.route.data.subscribe((res:any)=>{ 
    // this.details= res?.data?.a?.data;
      this.feedBack=res?.data?.data;
    // console.log("feedBack",this.feedBack)
    // console.log("routerouteroute",res?.data)
    //  if(this.details?.categories) {  
    //   this.category_ids =this.details?.categories.map((category:any)=>{
    //     return category?.id
    //   })   
    //  this.relatedProducts({categories_ids:this.category_ids , form_web:1 , type:this.type=='product'?'products':'services'})
    // }
    })
   
    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
        // console.log("langlanglanglang",lang)
        this.lang=lang;
        this.ProductOptions.rtl = (this.lang=='en') ? false : true  ;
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

  // @ViewChild('review') review!: ElementRef;
  @ViewChild('review', { static: false }) review!: ElementRef;

  scrollToSection(): void {
    this.review.nativeElement.scrollIntoView({ behavior: 'smooth' });
  //   const element = document.getElementById('smooth');
  // if (element) {
  //   element.scrollIntoView({ behavior: 'smooth' });
  // }
  }
}
