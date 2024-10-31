import { Component,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PublicService } from './services/public.service';
import { SharedModule } from './shared.module';
  
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , SharedModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
 
})
export class AppComponent implements OnInit {
  data:any=[];
  title = 'lazo-website';
  lang='';
  constructor(private public_service:PublicService ,private translate: TranslateService) { 
    if(sessionStorage.getItem('lang')=='ar') {
     this.lang='ar';
    }
    else {
    this.lang='en';
    }
    
    translate.setDefaultLang(this.lang);
    translate.use(this.lang);
    
    
   
    this.HomeData()
  }

  ngOnInit(): void {
  }
  
  HomeData() {
    this.public_service.Home().subscribe((res:any)=>{ 
      this.data=res['data']
      console.log("Home",this.data)
      this.public_service.homeBanners.next(res?.data?.banners)
      this.public_service.homeCategories.next(res?.data?.categories);
      this.public_service.homeOccasions.next(res?.data?.occasions)
    }) 
  }
}
 