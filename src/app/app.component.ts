import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PublicService } from './services/public.service';
 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , 
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  data:any=[];
  title = 'lazo-website';
  constructor(private public_service:PublicService ,private router:Router) {  
 
    // this.router.events.pipe(filter((event:any) => event instanceof NavigationEnd)).subscribe((event:NavigationEnd) => {
    //   window.scroll({ 
    //     top: 0, 
    //     left: 0, 
    //     behavior: 'smooth' 
    //   });
    // }) 

    this.public_service.Home().subscribe((res:any)=>{ 
      this.data=res['data']
      console.log("Home",this.data)
      this.public_service.homeBanners.next(res?.data?.banners)
      this.public_service.homeCategories.next(res?.data?.categories);
      this.public_service.homeOccasions.next(res?.data?.occasions)
      this.public_service.homeTopRatedProducts.next(res?.data?.top_rated_products);
      this.public_service.homeTopRatedProviders.next(res?.data?.top_rated_providers);
      this.public_service.homeTopRatedServices.next(res?.data?.top_rated_services);
    }) 
    
  }

  ngOnInit(): void {
     // this.HomeData();
  }

  // HomeData(){
  //   this.public_service.Home().subscribe((res:any)=>{ 
  //     this.data=res['data']
  //     console.log("Home",this.data)
  //     this.public_service.homeBanners.next(res?.data?.banners)
  //     this.public_service.homeCategories.next(res?.data?.categories);
  //     this.public_service.homeOccasions.next(res?.data?.occasions)
  //     this.public_service.homeTopRatedProducts.next(res?.data?.top_rated_products);
  //     this.public_service.homeTopRatedProviders.next(res?.data?.top_rated_providers);
  //     this.public_service.homeTopRatedServices.next(res?.data?.top_rated_services);
  //    }) 
  // }
 
}
 