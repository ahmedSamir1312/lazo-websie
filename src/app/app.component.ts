import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
  constructor(private public_service:PublicService ) {  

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
    // this.HomeData();
  }

  ngOnInit(): void {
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
 