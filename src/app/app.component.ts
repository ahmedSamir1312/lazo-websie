import { Component,HostListener,OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PublicService } from './services/public.service';
import { Location, LocationStrategy } from '@angular/common';
 
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';

import { CommonModule } from '@angular/common';
import { timer } from 'rxjs';
 
 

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
     
      if(lang) {
        this.lang=lang;
        this.HomeData();
      }
      else {
        if(sessionStorage.getItem('lang')=='ar') {
          this.lang='ar';
        }
        else {
          this.lang='en';
        }
      }

      
      if(this.lang=='ar'){
        document.body.setAttribute('lang','ar')
      }
      else {
        document.body.setAttribute('lang','en')
      }
 
      this.translate.setDefaultLang(this.lang);
      this.translate.use(this.lang);
 
      if(lang) {
        this.lang=lang;
      }
      else if(localStorage.getItem('lang')) {
        this.lang=JSON.stringify(localStorage.getItem('lang'));
      }
      else {
        this.lang='en';
        localStorage.setItem('lang',this.lang)
      }

      document.body.setAttribute('lang',this.lang)
  
       
    })

   // this.HomeData();
  }

  ngOnInit(): void { this.HomeData(); }
  
  HomeData() { 
    this.spinner.show()
    
    this.service.Home().subscribe((res:any)=>{
     
      this.data=res['data']
      this.spinner.hide()
      //console.log("Home",this.data)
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
 
 