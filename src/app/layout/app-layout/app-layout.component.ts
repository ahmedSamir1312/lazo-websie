import { Component , OnInit} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { CartComponent } from '../../components/request-order/cart/cart.component';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MobileNavbarComponent } from '../../shared/mobile-navbar/mobile-navbar.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HideCartDirective } from '../../directives/hide-cart.directive';
import { NotificationComponent } from '../../components/account/notification/notification.component';

import { MobileSideFilterComponent } from '../../shared/mobile-side-filter/mobile-side-filter.component';
import { EventEmitterService } from '../../services/event-emitter.service';
import { FilterService } from '../../services/filter.service';
import { DetailsService } from '../../services/details.service';
import { MobileCategoryFilterComponent } from '../../shared/mobile-category-filter/mobile-category-filter.component';
import { NewTopbarCategeoryOccasionComponent } from '../../components/filter/new-topbar-categeory-occasion/new-topbar-categeory-occasion.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { PublicService } from '../../services/public.service';
import { NgxSpinnerService } from 'ngx-spinner';
// import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
 
@Component({ 
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule, TranslateModule,NavbarComponent, MobileSideFilterComponent  ,CartComponent ,NotificationComponent,MobileNavbarComponent ,MobileCategoryFilterComponent ,CommonModule ,HideCartDirective ,NewTopbarCategeoryOccasionComponent ,FooterComponent], 
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss',
})
 
export class AppLayoutComponent implements OnInit{
  menuState:any = 'out';
  cartHide:boolean=false ;
  bellHide:boolean=false ;
  filterHide:boolean=false;
  categoriesHide:boolean=false ;
  categoryMenuHide:boolean=false;
  mob_toggle:boolean=false;
  mob_toggle_filter:boolean=false;
  isDetailsPage:boolean=false
  // categories:any=[];
  lang:any;
  constructor( private router:Router ,private observer: BreakpointObserver ,private spinner:NgxSpinnerService, private translate:TranslateService,public eventEmitterService: EventEmitterService  , private public_service:PublicService,private filter_service:FilterService , private details_service:DetailsService) {
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
    
     
    // this.observer.observe(['(max-width:500px)']).subscribe((screenSizes: any) => {
    //   if (screenSizes.matches) {
    //    this.mob_toggle=true
    //   } else {
    //    this.mob_toggle=false
    //   //  document.body.style.overflowY = 'auto';
    //   }
    // });
    this.observer.observe([ Breakpoints.XSmall, Breakpoints.Small , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge, '(max-width:425px)'] ).subscribe((screenSizes: any) => { //['(max-width:800px)']
        if (screenSizes.matches) { 
          if (screenSizes.breakpoints[Breakpoints.XSmall] ) { // mobile and tablet
            this.mob_toggle_filter=true
            this.mob_toggle=true
            if((this.router.url.split('/')[1] == 'product') || this.router.url.split('/')[1] == 'service') {
              this.isDetailsPage=true
            }
            else {
              this.isDetailsPage=false
            }
          } 
          else if( screenSizes.breakpoints[Breakpoints.Small]) {
            this.mob_toggle_filter=true
            this.mob_toggle=true //here
            this.isDetailsPage=false
            // document.body.style.overflowY = 'auto';
          }
          else if( screenSizes.breakpoints[Breakpoints.Medium] ||  screenSizes.breakpoints[Breakpoints.Large]  || screenSizes.breakpoints[Breakpoints.XLarge]  ) {
            this.mob_toggle_filter=false
            this.mob_toggle=false
            this.filterHide=false;
            this.isDetailsPage=false
          }
        }
    });
  
    this.filter_service.getRefreshSideFilter().subscribe((value:any)=>{
      // console.log("getRefreshSideFilter",typeof(value))
      if(typeof(value)=='boolean') {  
        this.filterHide = value;
        if(this.filterHide) {
          document.body.style.overflowY = 'hidden';
          this.filterHide=true;
        }
        else {
          document.body.style.overflowY = 'auto';
          this.filterHide=false;
        }
      }
    })

    this.details_service.getRefreshSideCategoriesFilter().subscribe((value:any)=>{
      this.observer.observe(['(max-width:800px)'] ).subscribe((screenSizes: any) => { 
        if (screenSizes.matches) { 
      // console.log("DDASASDASDASDASDASD",value!=null)
      if(value !=null) {
      if(typeof(value)=='boolean') {  
      this.categoriesHide = value;
      if(this.categoriesHide) {
        document.body.style.overflowY = 'hidden';
        this.categoriesHide=true;
      }
      else {
        document.body.style.overflowY = 'auto';
        this.categoriesHide=false;
      }
      }
      else if(typeof(value)=='object') { 
        this.categoriesHide=true
        document.body.style.overflowY = 'hidden';
      }
      }
      else if(value==null){
        this.categoriesHide=false
        document.body.style.overflowY = 'auto';

      }
    }
  })
    })

    this.public_service.getLanguage().subscribe((lang:any)=>{
     
      if(lang) {
         this.lang=lang;
      }
      else if(localStorage.getItem('lang')) {
        this.lang=localStorage.getItem('lang');
      }
     console.log("AppLayout AppLayout AppLayout",this.lang)
     this.spinner.show()
     this.loadHomeData()
    })
  }
  private firstLoad = true;
  ngOnInit(): void {
    // this.eventEmitterService.setEmitterCallback((value: boolean) => {
    //   this.filterHide = value;
    
    //   // console.log("filterHide",this.filterHide ,value)
    
    // if(this.filterHide) {
    //   document.body.style.overflowY = 'hidden';
    //   this.filterHide=true;
    // }else {
    //   document.body.style.overflowY = 'auto';
    //   this.filterHide=false;
    // }
    // });
    

    if (this.firstLoad) {
      this.firstLoad = false;
      this.loadHomeData();
    }
  
  
  }

  loadHomeData() {
    this.public_service.Home().subscribe((res: any) => {
      console.log("HomeData Loaded", res?.data);
      this.spinner.hide()
      this.public_service.homeTopRatedProviders.next(res.data.top_rated_providers);
      this.public_service.homeTopRatedProducts.next(res.data.top_rated_products);
      this.public_service.homeTopRatedServices.next(res.data.top_rated_services);

      this.public_service.homeCategories.next(res.data.categories);
      this.public_service.homeOccasions.next(res.data.occasions);
      this.public_service.homeBanners.next(res.data.banners);

      sessionStorage.setItem('cart_count', res.data.cart_items_count);
    },((err:any)=>{
      this.spinner.hide()
    })) 
  }
  cartMenuToggle(event:any){
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.cartHide=true;
    }
    else {
      document.body.style.overflowY = 'auto';
      this.cartHide=false;
      // this.router.navigateByUrl(this.router.url, {replaceUrl: true}).then(() =>
      // this.router.navigate([this.router.url]));
    }
  }

  bellMenuToggle(event:any){
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.bellHide=true;
    }
    else {
      document.body.style.overflowY = 'auto';
      this.bellHide=false;
    }
  } 
 
  menuToggle(event:any){
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.categoryMenuHide=true;
    }
    else {
      document.body.style.overflowY = 'auto';
      this.categoryMenuHide=false;
    }
  } 

 
  closeFilter(event:MouseEvent) {
    const targetElement = event.target as HTMLElement;
    if (targetElement.closest('side-filter')) {
      // console.log('Click inside side-filter, nothing happens');
      return;   
    }
    this.filter_service.setRefreshSideFilter(false)
    // this.eventEmitterService.emitEvent(false)    
  }
    
  closeCategoryFilter(event:MouseEvent) {
    const targetElement = event.target as HTMLElement;
    if (targetElement.closest('filter-store-categories')) {
      // console.log('Click inside side-filter, nothing happens');
      // this.details_service.setRefreshSideCategoriesFilter(false)
      return;   
    }
    this.details_service.setRefreshSideCategoriesFilter(false)
    // this.eventEmitterService.emitEvent(false)    
  }

}

