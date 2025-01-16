import { Component,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PublicService } from './services/public.service';
 
 
 
import { CommonModule } from '@angular/common';

 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RouterOutlet ], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  
})

 
export class AppComponent implements OnInit {
  data:any=[];
  title = 'lazo-website';
  lang='en';
 
  constructor(private service:PublicService ,private translate: TranslateService  ) { 
    //  this.HomeData();
    
     this.service.getLanguage().subscribe((lang:any)=>{
     
      if(lang) {
        this.lang=lang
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

 

    //   if(lang) {
    //     this.lang=lang;
      
    //   }
    //   else if(localStorage.getItem('lang')) {
    //     this.lang=JSON.stringify(localStorage.getItem('lang'));
      
    //   }
    //   else {
    //     this.lang='en';
    //     localStorage.setItem('lang',this.lang)
    //   }
    //   document.body.setAttribute('lang',this.lang)
    //  this.HomeData();
     })
     this.HomeData();
  }

  ngOnInit(): void { }
  
  HomeData() { 
    this.service.Home().subscribe((res:any)=>{ 
      this.data=res['data']
      console.log("Home",this.data)
      this.service.homeBanners.next(res?.data?.banners)
      this.service.homeCategories.next(res?.data?.categories);
      this.service.homeOccasions.next(res?.data?.occasions)
    }) 
  }
 
  
}
 
 