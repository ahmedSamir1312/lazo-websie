import { Component , OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
import { CartComponent } from '../../components/cart/cart.component';
import { CommonModule } from '@angular/common';
import { NotificationComponent } from '../../components/notification/notification.component';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule,NavbarComponent ,TopbarFilterComponent ,CartComponent ,NotificationComponent ,CommonModule],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss',
})
 
export class AppLayoutComponent implements OnInit{
  menuState:any = 'out';
  cartHide:boolean=false ;
  bellHide:boolean=false ;
  constructor( private router:Router , private route:ActivatedRoute ,private cart:CartService) {
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
    
    this.cart.getRefreshEditList().subscribe((res:any)=>{ // toggle cart after click edit button
      if(res){
        document.body.style.overflowY = 'hidden';
        this.cartHide=true;
      }
      else{
        document.body.style.overflowY = 'auto';
        this.cartHide=false;
      }
    })
  }

  ngOnInit(): void {
  }
  
  cartMenuToggle(event:any){
    if(event) {
      document.body.style.overflowY = 'hidden';
      this.cartHide=true;
    }else {
      this.cartHide=false;
      document.body.style.overflowY = 'auto';
      this.router.navigateByUrl(this.router.url, {replaceUrl: true}).then(() =>
      this.router.navigate([this.router.url]));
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

