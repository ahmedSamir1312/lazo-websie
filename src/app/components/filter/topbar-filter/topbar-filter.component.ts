import { Component, ElementRef,  NgZone,  OnInit, ViewChild } from '@angular/core';
import { CommonModule, LocationStrategy } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { LocalSearchPipe } from '../../../pipes/local-search.pipe';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { MatInputModule } from '@angular/material/input';
import { TopService } from '../../../services/top.service';

@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [ CommonModule ,FormsModule, HttpClientModule ,RouterModule,CollapseModule , MatMenuModule , MatIconModule ,NgSelectModule, MatInputModule, LocalSearchPipe],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss',
  
})
export class TopbarFilterComponent implements OnInit {
  @ViewChild('search',{static:false}) search!:ElementRef;

  public categories:any=[];
  public occasions:any=[]

  public types:any=['products' ,'services' , 'stores']
  public searchSelect:any="products"
  public selectedValue:any;

  public searchText:any='';
  public searchArr:any=[];
  public showHistoryList!:boolean;

  public showResults:boolean=false;
  public results:any= [] //['result one' , 'result two' , 'result three']

  constructor( private public_service:PublicService , private filter_service:FilterService , private top_service:TopService  , private route:ActivatedRoute , private router:Router ,private location: LocationStrategy) {
   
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
            this.types=['products' ,'services' , 'stores' ];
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
  }
   
  ngOnInit(): void {
    this.filterList();
  }
   
  filterList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
   //   console.log("filterCategories",this.categories)
    })

    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
     // console.log("homeOccasions",this.occasions)
    })
  
  }
 
  filterTopbar(type:any , obj:any){
    this.selectedValue=obj?.id
    this.filter_service.setRefreshTitle({title:type,value:obj?.name})
    this.top_service.setTopFilterRefresh({title:type,value:obj?.name})
    
    switch(type){
      case 'category' : {
        // if(this.searchText) {
        //   this.router.navigate(['/filter'], {queryParams: { category:obj?.id,search:this.searchText}}); 
        //   return ;
        // }
       // else {
        this.top_service.setPublicSearchRefresh(null)
        this.router.navigate(['/filter'], {queryParams: { category:obj?.id} });  
           
     //   }
        break ;
      }
      case 'occasion' : {
        // if(this.searchText) {
        //   this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id,search:this.searchText}}); 
        //   return ;
        // }
        // else {
          this.top_service.setPublicSearchRefresh(null)
          this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id} });  
        // }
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
  @ViewChild('ngSelect', { static: true }) ngSelect: any;
  ngAfterViewInit() {
    const dropdownElement = this.ngSelect.element;
    dropdownElement.addEventListener('click', (event: any) => {
      //  this.onChangeSearch(this.searchText)
      // console.log("searchSelect",event,this.searchSelect)
    });
  }

  onChangeSearch(value:any){
  // console.log("vvvvvv", this.searchSelect)
    this.setHistory(this.searchText);
 
    this.searchArr = this.results.filter((val:any) => {
      val.toLowerCase().includes(value)
    })
   
    // console.log("valuevaluevaluevaluevaluevalue",value.length)
    if(value==" ") {
      // this.showResults=false;
      this.searchText=''
      this.top_service.setPublicSearchRefresh(null)
    }

    else {
      this.searchText=value
      this.top_service.setPublicSearchRefresh(value)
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

  getHistory(value:any) {
    let history_pipe =sessionStorage.getItem('history_pipe')
    let stored_history:any =localStorage.getItem('history') ;
    if(stored_history) { 
      this.results=JSON.parse(stored_history)
    }
   
    if((this.results.length!=0  && this.searchText!='') && (this.results[this.results.length-1] != this.searchText) && history_pipe && history_pipe !='false') {
      this.showResults=true;
      this.showHistoryList=true;
    }

    else if (this.searchText=='') {
     // console.log("empty")
      this.showResults=false;
      this.showHistoryList=false;
      // this.top_service.setPublicSearchRefresh(null) 
     // this.router.navigate(['/filter'], {queryParams: { type:this.selectedValue} }); 
    }

    else {
      this.showResults=false;
      this.showHistoryList=false;
    }
    // console.log("results",this.results)
  }

  clearHistory(){
    localStorage.removeItem('history')
    sessionStorage.removeItem('history_pipe')
    this.results=[]
  }

}
