import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterModule , CarouselModule],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent implements OnInit {
  slides :any= [
    {image: 'assets/auth/carousel_1.svg'},
    {image: 'assets/auth/carousel_2.svg'},
    {image: 'assets/auth/carousel_3.svg'},
  ];

  SellerOptions: OwlOptions = {
    // rtl:false,
    loop: true,
    center:false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    margin:12,
    navSpeed: 700,
    navText: [' ',' '],
    dots: false,
    autoHeight: true,
    autoWidth: true,
    nav: false ,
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
  lang: any='';
  constructor() { } //public translate: TranslateService

  ngOnInit(): void {
   // Aos.init()
    // this.lang=this.flags.filter((flag:any)=>{
    //   return flag.code==localStorage.getItem('lang');
    // });
  //  console.log(this.lang);

  } 
changeLang(item:any ){
  this.lang[0]=item
  //this.translate.use(item.code);
}
}
