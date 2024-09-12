 
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { Component, OnInit  ,  HostListener, ViewEncapsulation, EventEmitter, Output } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { PublicService } from "../../services/public.service";
 
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [  FormsModule, HttpClientModule ,RouterModule ,CommonModule , MatButtonModule, MatMenuModule], 
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  encapsulation: ViewEncapsulation.None
}) 
  
export class NavbarComponent implements OnInit {
  @Output() cartEvent = new EventEmitter<boolean>();
  @Output() notificationEvent = new EventEmitter<boolean>();
  cartToggle:boolean=true ;
  pofileToggle:boolean=true ;
  bellsToggle:boolean=true ;
  accountTogggle:boolean=true; 
  navbarOpen = false;
  public clicked = false;
  _el: any;
  user:any ={};
 
  toggleNavbar() {
   this.navbarOpen = !this.navbarOpen;
  }

  constructor(private auth:AuthService ,  public service:PublicService,private router:Router) { 
    this.auth.currentUser.subscribe((currentUserSubject:any) => {
      this.user = currentUserSubject ; 
    })
  }
 
  ngOnInit() {}

  onClick(event:any): void {
    event.preventDefault();
    event.stopPropagation();
    this.clicked = true;
  }

  goHome() {
  //   this.router.navigate(['/'])
  //   this.service.setPublicHomeRefresh(true)
  //   this.auth.currentUser.subscribe((currentUserSubject:any) => {
  //     if(currentUserSubject) {
  //       this.user = currentUserSubject ; 
  //     }else {
  //       this.user ={}
  //     }
      
  //   })
  }

  Logout() {
   // console.log("logout");
    this.user={}
    localStorage.removeItem("current_admin") ;
    localStorage.removeItem("token") ;
    this.service.setPublicHomeRefresh(true)
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }


  @HostListener('document:click', ['event'])
  
  private clickedOutside(event:any): void {
    if (this.clicked) {
      this._el.nativeElement.querySelector('.dropdown-menu').classList.toggle('show');
    }
  }


  cartMenuToggle(status:any){
    this.cartToggle=!this.cartToggle
    this.cartEvent.emit(status)
  }
  
  notificationMenuToggle(status:any) {
    this.bellsToggle=!this.bellsToggle
    this.notificationEvent.emit(status)
  }
}