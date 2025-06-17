import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PublicService } from './services/public.service';
import {  LocationStrategy } from '@angular/common';
 
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';

import { CommonModule } from '@angular/common';
 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RouterOutlet ,NgxSpinnerModule  ], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  
})

 
export class AppComponent implements OnInit {
  data:any=[];
  title = 'lazo-website';
  lang='';
 
  constructor(private service:PublicService ,private translate: TranslateService ,  private spinner: NgxSpinnerService,  private locationStrategy: LocationStrategy,  private router: Router ) { 
    //  this.HomeData();
    
  //  this.backToHome();
    
     this.service.getLanguage().subscribe((lang:any)=>{
      console.log("SSSSSSSSS",lang)
      if(lang) {
        this.lang=lang;
       this.HomeData();
      }
      else {
        if(localStorage.getItem('lang')=='ar') {
          this.lang='ar';
        }
        else {
          this.lang='en';
        }
      }

      
      if(this.lang=='ar'){
        document.body.setAttribute('lang','ar')
        this.translate.setDefaultLang('ar');
        this.translate.use('ar');
      }
      else {
        document.body.setAttribute('lang','en')
        this.translate.setDefaultLang('en');
        this.translate.use('en');
      }
     
    
    })
 
   
  }

  ngOnInit(): void { this.HomeData(); }
  
  HomeData() { 
    this.spinner.show();
    this.service.Home().subscribe((res:any)=>{
    this.data=res['data'];
    this.spinner.hide();
      //console.log("Home",this.data)
      this.service.homeTopRatedProviders.next(res?.data?.top_rated_providers)
      this.service.homeTopRatedProducts.next(res?.data?.top_rated_products)
      this.service.homeTopRatedServices.next(res?.data?.top_rated_services)
     

      this.service.homeBanners.next(res?.data?.banners)
      this.service.homeCategories.next(res?.data?.categories);
      this.service.homeOccasions.next(res?.data?.occasions)
    },(err:any)=>{
      this.spinner.hide()
    }) 
  }
 
  // @HostListener('window:popstate', ['$event'])
  // onPopState(event: Event) {
  //  timer(50).subscribe(()=>{
  //     this.router.navigate(['/'], { replaceUrl: true }); 
  //   })
   
  // }
  
}
 
 