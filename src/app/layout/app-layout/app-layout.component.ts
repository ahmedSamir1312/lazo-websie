import { Component , OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
import { CartComponent } from '../../components/request-order/cart/cart.component';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MobileNavbarComponent } from '../../shared/mobile-navbar/mobile-navbar.component';
import { TranslateModule } from '@ngx-translate/core';
import { NewMegaMenuComponent } from '../../shared/new-mega-menu/new-mega-menu.component';
 
@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule, TranslateModule,NavbarComponent ,TopbarFilterComponent ,NewMegaMenuComponent,CartComponent ,MobileNavbarComponent ,CommonModule],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss',
})
 
export class AppLayoutComponent implements OnInit{
  menuState:any = 'out';
  cartHide:boolean=false ;
  bellHide:boolean=false ;
  mob_toggle:boolean=false;
  constructor( private router:Router , private route:ActivatedRoute ,private observer: BreakpointObserver,private cart:CartService) {
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;

    this.observer.observe(['(max-width: 500px)']).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
       this.mob_toggle=true
      } else {
       this.mob_toggle=false
      }
    });
  }

  ngOnInit(): void {
  
  }
  
  cartMenuToggle(event:any){
   
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.cartHide=true;
    }else {
      document.body.style.overflowY = 'auto';
      this.cartHide=false;
      // this.router.navigateByUrl(this.router.url, {replaceUrl: true}).then(() =>
      // this.router.navigate([this.router.url]));
    }
  }

  bellMenuToggle(event:any){
    if(event) {
      this.bellHide=true;
      document.body.style.overflowY = 'hidden';
    }else {
      this.bellHide=false;
      document.body.style.overflowY = 'auto';
    }
  } 
 
}

