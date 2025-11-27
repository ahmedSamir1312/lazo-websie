import { Component, Inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PublicService } from './services/public.service';
import {  DOCUMENT, LocationStrategy } from '@angular/common';
 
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
 
  constructor(@Inject(DOCUMENT) private document: Document ,private service:PublicService ,private translate: TranslateService ,  private spinner: NgxSpinnerService,  private locationStrategy: LocationStrategy,  private router: Router ) { 
   //  this.HomeData();
   //  this.backToHome();
    this.service.getLanguage().subscribe((lang:any)=>{
    
      if(lang) {
        this.lang=lang;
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
     this.HomeData();
    })
  }

  ngOnInit(): void { 
  // this.HomeData();
    const nonce = this.generateNonce();

    // امسك الميتا tag بتاعة الـ CSP
    const meta = this.document.querySelector('meta[http-equiv="Content-Security-Policy"]');
    if (meta) {
      meta.setAttribute('content', `
        style-src 'self' https://eu-prod.oppwa.com 'unsafe-inline';
        frame-src 'self' https://eu-prod.oppwa.com;
        script-src 'self' https://eu-prod.oppwa.com 'nonce-${nonce}';
        connect-src 'self' https://eu-prod.oppwa.com;
        img-src 'self' https://eu-prod.oppwa.com;
      `);
    }

    // مثال لإضافة nonce لسكربت داخلي
    const script = this.document.createElement('script');
    script.setAttribute('nonce', nonce);
    script.text = `
      var wpwlOptions = { style: "plain" };
    `;
    this.document.head.appendChild(script);
  }
  
  generateNonce(length = 16): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  HomeData() { 
    this.spinner.show();
    this.service.Home().subscribe((res:any)=>{
    this.data=res['data'];
    this.spinner.hide();
      console.log("Home",res?.data)
      sessionStorage.setItem('cart_count',res?.data?.cart_items_count)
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
 
 