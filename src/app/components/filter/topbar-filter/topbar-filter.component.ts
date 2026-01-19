import { Component, ElementRef,  OnInit, ViewChild } from '@angular/core';
import { CommonModule, LocationStrategy } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
// import { LocalSearchPipe } from '../../../pipes/local-search.pipe';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { MatInputModule } from '@angular/material/input';
import { TopService } from '../../../services/top.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [ CommonModule ,FormsModule, TranslateModule, HttpClientModule ,RouterModule,CollapseModule , MatMenuModule , MatIconModule ,NgSelectModule, MatInputModule ], //, LocalSearchPipe
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss',
  
})
export class TopbarFilterComponent implements OnInit {
  @ViewChild('search',{static:false}) search!:ElementRef;
  public modalRef?: BsModalRef;
  public categories:any=[];
  public occasions:any=[]
   
  public types:any=['products' ,'services' , 'stores']
  //  public types:any= [this.translate.instant('products') , this.translate.instant('services') , this.translate.instant('stores')]
  public searchSelect:any="products"
  public selectedValue:any;

  public searchText:any='';
  public searchArr:any=[];
  public showHistoryList!:boolean;

  public showResults:boolean=false;
  public results:any= [] //['result one' , 'result two' , 'result three']

  constructor( private public_service:PublicService , private filter_service:FilterService , private top_service:TopService  ,public modalService: BsModalService, private route:ActivatedRoute , private router:Router ,private location: LocationStrategy , private translate:TranslateService) {
   
    this.route.queryParams.subscribe((params:any) => { 
      if( Object.keys(params).length==0 ) {  // if change filter page close history 
        this.showHistoryList=false ;
        this.showResults=false ;
      }
      else {
        // if(Object.keys(params).length==0) 
        this.selectedValue =Object.values(params)[0]
        switch(Object.keys(params)[0]) {
          // case 'category' : {
          //   this.types=['products' ,'services' , 'stores' ,'categories'];
          //   this.searchSelect='categories';
          //   break ;
          // } ;
          // case 'occasion' : {
          //   this.types=['products' ,'services' , 'stores' ,'occasions'];
          //   this.searchSelect='occasions';
          //   break ;
          // }
          case 'type' : {
            this.types=['products','services','stores'];
            let type=Object.values(params)[0]
            switch(type) {
              case 'top_seller':
              case 'stores': {
                this.searchSelect='stores';
                break ;
              }
              case 'best_products':
              case 'products': {
                  this.searchSelect='products';
                  break ;
              }
              case 'best_services':
              case 'services': {
              this.searchSelect='services';
              break ;
              }
            }
            break ;
          }

          case 'web' : {
            let storedWeb:any = sessionStorage.getItem('web');
            if(storedWeb) {
              let storedForm=JSON.parse(storedWeb)  
              if(storedForm?.type) {
              // this.types=['products' ,'services' , 'stores' ];
                this.searchSelect=storedForm?.type;
              }
              if(storedForm?.is_promoted) {
              //  this.types=['products' ,'services' , 'stores' ];
                this.searchSelect='stores';
              }
            }
          
            break ;
          }

          default : {
          //  this.types=['products' ,'services' , 'stores'];
          this.searchSelect = 'products' ;
          }
        }
      }
    })
  
    this.top_service.getPublicSearchRefresh().subscribe((res:any)=>{
      if(res) {
        this.searchText=res;
      }else {
        this.searchText='';
      }
    })

    this.router.events.subscribe((event:any) => {  
      if((event instanceof NavigationEnd)) { // && (event.url!='/auth/login')
      //  console.log("event",event.url)  
        if(event.url=='/') {
          this.searchSelect='products';
        }
        else {
          return ;
        }
      } 
    });
 
    // this.public_service.generateIconFromDescription('flower').subscribe((res:any)=>{
    //   console.clear()
    //   console.log('flower',res)
    // })
   // this.getHistory(); 
  }
   
  ngOnInit(): void {
    this.filterList();
  }
   
  filterList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
    })

    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
      this.occasions=occasions;
    })
  
  }
 
  filterTopbar(type:any , obj:any){
    this.selectedValue=obj?.id
    this.filter_service.setRefreshTitle({title:type,value:obj?.name})
    this.top_service.setTopFilterRefresh({title:type,value:obj?.name})
    
    switch(type){
      case 'category' : {
        this.top_service.setPublicSearchRefresh(null)
        // this.top_service.setLocalSearchRefresh(null)
        this.router.navigate(['/filter'], {queryParams: { category:obj?.id} });  
        break ;
      }
      case 'occasion' : {
        this.top_service.setPublicSearchRefresh(null)
        // this.top_service.setLocalSearchRefresh(null)
        this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id} });  
        break ;
      }
    }

    this.showResults=false;
    this.showHistoryList=false;
  }
  
  searchInputFilterValue(event:any) {
    this.searchSelect=event
    this.top_service.setTopFilterRefresh({title:this.searchSelect,value:null})
  }
  
  onSearch() {
    if (!this.searchText) return;
    this.onChangeSearch(this.searchText);
    this.modalService.hide();
  }

  onChangeSearch(value:any){
    this.setHistory(this.searchText);
    this.searchArr = this.results.filter((val:any) => {
      val.toLowerCase().includes(value)
    })
   
    if(value=="") {
      // this.showResults=false;
      this.searchText=''
      this.top_service.setPublicSearchRefresh(null)
      // this.top_service.setLocalSearchRefresh(null)
    }

    else {
      this.searchText=value
      this.top_service.setPublicSearchRefresh(value)
      // this.top_service.setLocalSearchRefresh(value)
      this.modalService.hide()
    }
   
    switch(this.searchSelect) {

      case 'products' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'products',search:this.searchText}}); //best_products
        }
        else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'products'} });  
        }
        break ;
      }
    
      case 'services' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'services',search:this.searchText}}); //best_services
        }
        else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'services'} });  
        }
        break ;
      }

      case 'stores' : {
  
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'stores',search:this.searchText}}); //top_seller
        }
        else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'stores'}});    
        }
        break ;
      } 
  
      // case 'categories' : {
  
      //   if(this.searchText) {
      //    this.router.navigate(['/filter'], {queryParams: { category:this.selectedValue,search:this.searchText}}); 
      //   }else {
      //     this.top_service.setPublicSearchRefresh(null);
      //     this.router.navigate(['/filter'], {queryParams: { category:this.selectedValue}});    
      //   }
      
      //   break ;
      // } 

      // case 'occasions' : {
  
      //   if(this.searchText) {
      //    this.router.navigate(['/filter'], {queryParams: { occasion:this.selectedValue,search:this.searchText}}); 
      //   }else {
      //     this.top_service.setPublicSearchRefresh(null);
      //     this.router.navigate(['/filter'], {queryParams: { occasion:this.selectedValue}});    
      //   }
      
      //   break ;
      // } 
      
    }
 
  }

  setHistory(value:any) {
    let parse_history:any =[];
    let stored_history:any =localStorage.getItem('history') ;
    if(stored_history) { // array exists in browser
      parse_history =JSON.parse(stored_history)
      if(parse_history.length!=0 && parse_history.length<3 && value!='' && (!parse_history.includes(value))) {
        parse_history.push(value)
        localStorage.setItem('history',JSON.stringify(parse_history)) 
      }
    }
    else {
      if(value!='') {  
        parse_history.push(value) 
        localStorage.setItem('history',JSON.stringify(parse_history))
      }   
    }
  }

  getHistory() {
    this.showHistoryList=true;
    let history_pipe =sessionStorage.getItem('history_pipe')
    let stored_history:any =localStorage.getItem('history') ;
    if(stored_history) { 
      this.results=JSON.parse(stored_history)
    }
    if(this.results.length!=0){
      this.showResults=true;
     this.showHistoryList=true;
    }else{
     this.showResults=false;
     this.showHistoryList=false;
    }
    // if((this.results.length!=0  && this.searchText!='') && (this.results[this.results.length-1] != this.searchText) && history_pipe && history_pipe !='false') {
    //   this.showResults=true;
    //   this.showHistoryList=true;
    // }

    // else if (this.searchText=='') {
    //  // console.log("empty")
    //   this.showResults=false;
    //   this.showHistoryList=false;
    //   // this.top_service.setPublicSearchRefresh(null) 
    //  // this.router.navigate(['/filter'], {queryParams: { type:this.selectedValue} }); 
    // }

    // else {
    //   this.showResults=false;
    //   this.showHistoryList=false;
    // }
    // console.log("results",this.results)
  }

  clearHistory(){
    localStorage.removeItem('history')
    sessionStorage.removeItem('history_pipe')
    this.results=[]
  }

}