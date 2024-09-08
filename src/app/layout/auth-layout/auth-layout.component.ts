import { Component,  OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { timer } from 'rxjs';
 
 
@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterModule , CarouselModule],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent implements OnInit {
  lang: any='';
  public start_position:any  ;
  @ViewChild('activeSlides',{static:false}) activeSlides!:any;

  slides :any= [
    {id:1,image: 'assets/auth/carousel_1.svg', title:'Welcome to ' , description:'Unique platform to make gift giving a special and easy experience. Discover carefully selected products and services for every occasion.'},
    {id:2,image: 'assets/auth/carousel_2.svg', title:'Create your perfect gift' , description:'Choose products from different stores and design your own gift. We will wrap it in an elegant style befitting your loved one.'},
    {id:3,image: 'assets/auth/carousel_3.svg', title:'Distinctive gifts and services' , description:'Choose from ready-made gifts or service cards, a seamless purchasing experience and fast delivery.'},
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
  constructor(private router:Router) { 
    // this.router.events.subscribe((event:any) => {  
    //   //console.log("event",event.url)
    //   if((event instanceof NavigationEnd)) { // && (event.url!='/auth/login')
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
