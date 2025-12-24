 
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { Component, OnInit  ,  HostListener, ViewEncapsulation, EventEmitter, Output, TemplateRef, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { ActivatedRoute, NavigationEnd, NavigationStart, Router, RouterModule } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { AuthService } from "../../services/auth.service";
import { CartService } from "../../services/cart.service";
import { PublicService } from "../../services/public.service";
import { TopService } from "../../services/top.service";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { TopbarFilterComponent } from "../../components/filter/topbar-filter/topbar-filter.component";
import { CountriesComponent } from "../countries/countries.component";
import { filter, timer } from "rxjs";
// import { ResetCartComponent } from "../reset-cart/reset-cart.component";
 
@Component({
  selector: 'app-navbar', 
  standalone: true,
  imports: [ FormsModule, HttpClientModule ,RouterModule ,TranslateModule ,CommonModule , MatButtonModule, MatMenuModule], 
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  encapsulation: ViewEncapsulation.None
}) 
  
export class NavbarComponent implements OnInit {
 
  @Output() cartEvent = new EventEmitter<boolean>();
  @Output() notificationEvent = new EventEmitter<boolean>();
  @Output() categoryMenuEvent = new EventEmitter<boolean>();
  cartToggle:boolean=true ;
  pofileToggle:boolean=true ;
  bellsToggle:boolean=true ;
  menuToggle:boolean=true;
  accountTogggle:boolean=true; 
  navbarOpen = false;
  public clicked = false;
  _el: any;
  user:any ={};
  showCart:boolean=true;
  showNotification:boolean=true;
  lang:any='en';
  count:number=0;
  modalRef!: BsModalRef;
  public selected_city:any;
  is_home_page:boolean=false;
  constructor(private auth:AuthService ,private route:ActivatedRoute ,private cart:CartService ,private cdr: ChangeDetectorRef , private top_service:TopService, public service:PublicService,private router:Router ,public modalService: BsModalService , private translate:TranslateService) { 
    
    this.auth.currentUser.subscribe((currentUserSubject:any) => {
      this.user = currentUserSubject ; 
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
    
    this.service.getCountriesRefresh().subscribe((data:any)=>{
     if(data) {
      this.selected_city=data;
      //console.log("selected_city",this.selected_city)
     }
     else if(Object.keys(JSON.parse(localStorage.getItem('selected_countries') || '{}')).length!=0){
     this.selected_city=JSON.parse(localStorage.getItem('selected_countries') || '{}')
     } 
    //  else {
    //   this.selected_city = {
    //     name:'Riyadh',
    //     flag:'https://flagcdn.com/w40/sa.png',
    //     lat: 24.7136,
    //     lng: 46.6753
    //   }
    //  }
      
    }) 

    this.service.getCartNotificationRefresh().subscribe((res:any)=>{
      if(res) {
        this.count=res
      }
      else {
        this.count=0
      }
    })

    this.service.getLanguage().subscribe((lang:any)=>{
     
     if(lang) {
        this.lang=lang;
     }
     else {
        if(localStorage.getItem('lang')=='ar') {
          this.lang='ar';
        }
        else {
          this.lang='en';
        }
     }
    
    if(this.lang=='ar'){
      document.body.setAttribute('lang','ar')
    }
    else {
     document.body.setAttribute('lang','en')
    }
    localStorage.setItem('lang',this.lang)
    this.translate.setDefaultLang(this.lang);
    this.translate.use(this.lang);
    })

    //  this.router.events.subscribe((event:any) => {  
    //    if((event instanceof NavigationEnd)) { //to hide cart icon in checkout page
    //     const url =this.router.url.split('/')[1];
    //     console.log("event" , url)  
    //     if(url=='ready_made' || url=='unready_made' || url=='instant') {
    //        this.showCart=false;
    //     }
    //     else {
    //      this.showCart=true;
    //     }
    //   } 
    //  });
    
    // ✅ نفذيها أول مرة (وقت reload)
    this.handleCartVisibility(this.router.url);

    // ✅ وبعد كده مع أي navigation
    this.router.events.subscribe((event: any) => {
      if (event instanceof NavigationEnd) {
        this.handleCartVisibility(event.urlAfterRedirects);
      }
    });

 
  }

  
private handleCartVisibility(url: string) {
  const mainRoute = url.split('/')[1];
  console.log('route:', mainRoute);

  this.showCart = !(
    mainRoute === 'ready_made' ||
    mainRoute === 'unready_made' ||
    mainRoute === 'instant'
  );
}

 
  ngOnInit() {
    console.log("user",this.user)
    if(this.user && Object.keys(this.user).length!=0){
      this.collectionList();
    }

    if(Object.keys(JSON.parse(localStorage.getItem('selected_countries') || '{}')).length==0){
      this.addLocation()
    }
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
    // this.service.Home().subscribe((res:any)=>{
    //   this.service.setPublicHomeRefresh(res)
    // })    
  }
 
  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }

  onClick(event:any): void {
    event.preventDefault();
    event.stopPropagation();
    this.clicked = true;
  }

  goHome() {
    this.top_service.setPublicSearchRefresh(null) ;
    // if(this.router.url!='/') { 
      this.router.navigate(['/']).then(()=>{
        this.service.Home().subscribe((res:any)=>{
          this.service.setPublicHomeRefresh(res);
        });  
      })

    // }  
    // else {
     // this.service.Home().subscribe((res:any)=>{
       // this.service.setPublicHomeRefresh(res)
      // })
    // }
  }

  Logout() {
    this.user={}
    sessionStorage.removeItem('cart_count');
    localStorage.removeItem("current_admin");
  //localStorage.removeItem("selected_countries");
    localStorage.removeItem("token") ;
    sessionStorage.removeItem('list')
    sessionStorage.removeItem('web')
    this.service.setCartNotificationRefresh(0) 
    this.cart.setRefreshSelectedList({list:{} , in_cart:false})
    this.auth.logout();
    // this.auth.currentUserSubject.next(null);
    if(this.router.url!='/') {
      this.router.navigate(['/'])
    } 
    else {
      this.service.Home().subscribe((res:any)=>{
        this.service.setPublicHomeRefresh(res)
      })
    }
  }
 
  toggleNavbar() {
    this.navbarOpen = !this.navbarOpen;
  }
 
  @HostListener('document:click', ['$event'])
  clickedOutside(event: any): void {
    if (this.clicked) {
      this._el.nativeElement.querySelector('.dropdown-menu').classList.toggle('show');
    }
  }

  @HostListener('window:scroll', ['$event'])
  setOrderTab(event: any): void {
    sessionStorage.setItem('status', '0');
  }

  cartMenuToggle(status:any){
    this.cartToggle=!this.cartToggle
    this.cartEvent.emit(status)
  }
 
  notificationMenuToggle(status:any) {
    this.bellsToggle=!this.bellsToggle
    this.notificationEvent.emit(status)
  }
  
  categoryMenuToggle(status:any) {
    this.menuToggle=!this.menuToggle;
    this.categoryMenuEvent.emit(status)
  }
 

  @Output() filterDateEvent = new EventEmitter<any>();
  openSearch() {
    this.filterDateEvent.emit([])
    sessionStorage.removeItem('SubSelectedForm')
    this.top_service.setPublicSearchRefresh(null) 
    this.modalService.show(TopbarFilterComponent, {class:'modal-lg'}); // modal-dialog-centered
  }
 
  addLocation() {
   this.modalRef =this.modalService.show(CountriesComponent, {class:'modal-lg' ,backdrop: 'static', keyboard: false}); // modal-dialog-centered
   this.modalRef.onHidden?.subscribe(() => {
    timer(1000).subscribe(()=>{
       this.router.navigate(['/'])
    })
   })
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

  refreshCollection() {
    if(this.user && Object.keys(this.user).length!=0){
      this.collectionList();
    }
   
  }
}