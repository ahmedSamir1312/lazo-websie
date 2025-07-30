 
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { Component, OnInit  , EventEmitter, Output, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { NavigationEnd, Router, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { filter, timer } from "rxjs";
import { TopbarFilterComponent } from "../../components/filter/topbar-filter/topbar-filter.component";
import { AuthService } from "../../services/auth.service";
import { CartService } from "../../services/cart.service";
import { PublicService } from "../../services/public.service";
import { CountriesComponent } from "../countries/countries.component";
 
 

@Component({
  selector: 'mobile-navbar',
  standalone: true,
  imports: [ FormsModule, HttpClientModule ,TranslateModule ,RouterModule ,CommonModule , MatButtonModule, MatMenuModule],
  templateUrl: './mobile-navbar.component.html',
  styleUrl: './mobile-navbar.component.scss'
})
export class MobileNavbarComponent implements OnInit {
  count:number=0;
  @Output() cartEvent = new EventEmitter<boolean>();
  @Output() notificationEvent = new EventEmitter<boolean>();
  cartToggle:boolean=true ;
  pofileToggle:boolean=true ;
  bellsToggle:boolean=true ;
  accountTogggle:boolean=true; 
  user:any ={};
  showCart:boolean=true;
  showMenu:boolean=false
  lang:any='en';
  modalRef!: BsModalRef;
  public selected_city:any;
  is_home_page:boolean=false;
  constructor(private auth:AuthService ,private cdr: ChangeDetectorRef ,private cart:CartService , public service:PublicService,private router:Router ,public modalService: BsModalService) { 
    this.auth.currentUser.subscribe((currentUserSubject:any) => {
      this.user = currentUserSubject ; 
    })
 
    this.service.getCartNotificationRefresh().subscribe((res:any)=>{
      if(res) {
        this.count=res
      }
      else {
        this.count=0
      }
    })

    if(this.router.url =='/') {
      this.is_home_page=true;
    }
    else {
      this.is_home_page=false;
    }

    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      if(event.url == '/') {
        this.is_home_page=true;
      }
      else{
        this.is_home_page=false;
      }
      this.cdr.detectChanges(); 
    });
  }
 
  ngOnInit() {
    if(this.user && Object.keys(this.user).length!=0){
      this.collectionList();
    }

    if(Object.keys(JSON.parse(localStorage.getItem('selected_countries') || '{}')).length==0){
      this.addLocation()
    }
  }

  @Output() categoryMenuEvent = new EventEmitter<boolean>();
  menuToggle:boolean=true;
  categoryMenuToggle(status:any) {
    this.menuToggle=!this.menuToggle;
    this.categoryMenuEvent.emit(status)
  }

  addLocation() {
   
    this.modalRef =this.modalService.show(CountriesComponent, {class:'modal-lg' ,backdrop: 'static', keyboard: false}); // modal-dialog-centered
     
    this.modalRef.onHidden?.subscribe(() => {
     timer(1000).subscribe(()=>{
        this.router.navigate(['/'])
     })
    })
   }
  changeLanguage(lang:any){
    if(lang=='ar') {
      this.lang='en';
    }
    else {
      this.lang='ar';
    }
    this.service.setLanguage(this.lang)
    sessionStorage.setItem('lang',this.lang)
  }
  
  onClick(event:any) {
    timer(100).subscribe((res:any)=>{
      this.showMenu=false; 
      (<HTMLInputElement>document.getElementById('menu-toggle')).checked=false;
    })
  }

  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }
  
  toggleNavbar(event:any) {
    if(event.target.checked==true){ 
      this.showMenu=true;
      if(this.user && Object.keys(this.user).length!=0){
        this.collectionList();
      }
    }else {
      this.showMenu=false 
    }
  }

  goHome() {
    if(this.router.url!='/') {
      timer(100).subscribe((res:any)=>{
        this.showMenu=false; 
        (<HTMLInputElement>document.getElementById('menu-toggle')).checked=false;
        this.router.navigate(['/']).then(()=>{
          this.service.Home().subscribe((res:any)=>{
            this.service.setPublicHomeRefresh(res);
          });
      })
    })
    } 
    // else {
    //   // this.service.Home().subscribe((res:any)=>{
    //   //   this.service.setPublicHomeRefresh(res)
    //   // })
    // }
  
  }

  Logout() {
    this.user={};
    sessionStorage.removeItem('cart_count');
    localStorage.removeItem("current_admin") ;
    localStorage.removeItem("token") ;
    this.service.setCartNotificationRefresh(0) 
    this.cart.setRefreshSelectedList({list:{} , in_cart:false})
    this.auth.logout();
    // this.auth.currentUserSubject.next(null);
    if(this.router.url!='/') {
      this.router.navigate(['/'])
    } 
    else {
      // this.service.Home().subscribe((res:any)=>{
     
      this.service.Home().subscribe((res:any)=>{
        this.service.setPublicHomeRefresh(res)
     })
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
  
  setOrderTab() {
    sessionStorage.setItem('status','0')
  }

  openSearch() {
    this.modalService.show(TopbarFilterComponent, {class:'modal-lg'});  
  }

  collection_id:any ;
  is_empty_collection:boolean=false;
  collectionList(){
    this.cart.collectionShow().subscribe((res:any)=>{
     this.collection_id =res['data'].find((element: any) => element.tag_id == 0)?.id;
    
    //  if((res['data'].length==1) && res['data'][0]['items'].length==0) { // there is one default collection with no items 
    //   console.log("collectionList",res)
    //   this.is_empty_collection=true
    //  }
    //  else {
    //   this.is_empty_collection=false
    //  }
    })
  }
  
  goWishlist() {
    // if(!this.is_empty_collection) {
      this.router.navigate(['/wishlist'], {queryParams: {collection_id:this.collection_id}});  
    // }
    // else {
    //   this.router.navigate(['/wishlist']);  
    // }
  }
 
}