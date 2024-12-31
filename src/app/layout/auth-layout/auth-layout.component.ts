import { Component,  OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
 
@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterModule , CarouselModule , TranslateModule ],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss',  
})

export class AuthLayoutComponent implements OnInit {
  lang: any='';
  public start_position:any  ;
  @ViewChild('activeSlides',{static:false}) activeSlides!:any;

  slides :any= [
    {id:1,image: 'assets/auth/carousel_1.svg', title:this.translate.instant('AUTH_SLIDER.TITLE_ONE') , description:this.translate.instant('AUTH_SLIDER.DESCRIPTION_ONE')},
    {id:2,image: 'assets/auth/carousel_2.svg', title:this.translate.instant('AUTH_SLIDER.TITLE_TWO') , description:this.translate.instant('AUTH_SLIDER.DESCRIPTION_TWO')},
    {id:3,image: 'assets/auth/carousel_3.svg', title:this.translate.instant('AUTH_SLIDER.TITLE_THREE') , description:this.translate.instant('AUTH_SLIDER.DESCRIPTION_THREE')},
  ];
 
  authOptions: OwlOptions = {
    // rtl:false,
    loop: true,
    center:false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    margin:12,
    navSpeed: 900,
    navText: ['',''],
    dots: true,
    autoHeight: true,
    autoWidth: true,
    nav: false ,
    // startPosition: this.start_position,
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
  
  flags:any=[
    {
      name:'English' , code:'en' , flag:'assets/flags/en.svg'
    },
    {
      name:'العربية' , code:'ar' , flag:'assets/flags/su.svg'
    },
  ]
 
  //public translate: TranslateService
  constructor(private router:Router , private translate:TranslateService) { 
    // this.router.events.subscribe((event:any) => {  
    //   //console.log("event",event.url)
    //   if((event instanceof NavigationEnd)) { // && (event.url!='/auth]')
    //     timer(100).subscribe((res)=>{
    //       this.activeSlides.next();
    //       //this.activeSlides.to(1)
    //     })
    //   } 
    // });
  }  

  ngOnInit(): void {
   // Aos.init()
    // this.lang=this.flags.filter((flag:any)=>{
    //   return flag.code==localStorage.getItem('lang');
    // });
  //  console.log(this.lang);
  
  } 
 
  ngAfterViewInit(){
  }

  changeLang(item:any ){
    this.lang[0]=item
    //this.translate.use(item.code);
  }
}
