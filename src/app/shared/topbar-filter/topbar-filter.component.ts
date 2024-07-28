import { Component, ElementRef,  OnInit, ViewChild } from '@angular/core';
import { CommonModule, LocationStrategy } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { PublicService } from '../../components/services/public.service';
import { FilterService } from '../../components/services/filter.service';
import { LocalSearchPipe } from '../../pipes/local-search.pipe';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

import {MatInputModule} from '@angular/material/input';
import { TopService } from '../../components/services/top.service';
@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [ CommonModule ,FormsModule, HttpClientModule ,RouterModule,CollapseModule , MatMenuModule , MatIconModule ,NgSelectModule, MatInputModule, LocalSearchPipe],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss'
})
export class TopbarFilterComponent implements OnInit {
 @ViewChild('search',{static:false}) search!:ElementRef;
  categories:any=[];
  occasions:any=[]
  showResults:boolean=false;
  public results:any=['result one' , 'result two' , 'result three']
  types:any=['products' ,'services' , 'stores']
  searchSelect:any="products"
  searchText:any='';
  searchArr:any=[];
  cancelSearch!:boolean;
  constructor(private public_service:PublicService , private filter_service:FilterService , private top_service:TopService  , private route:ActivatedRoute , private router:Router ,private location: LocationStrategy) {
 
    // this.filter_service.getSideFilterRefresh().subscribe((res:any)=>{
    //   console.log("sideForm ",res)
    // })

    this.route.queryParams.subscribe((params:any) => {  
      this.selectedValue =Object.values(params)[0]
      switch(Object.keys(params)[0]) {
        case 'category' : {
          this.types=['products' ,'services' , 'stores' ,'categories'];
          this.searchSelect='categories';
          break ;
        } ;
        case 'occasion' : {
          this.types=['products' ,'services' , 'stores' ,'occasions'];
          this.searchSelect='occasions';
          break ;
        }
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
              this.types=['products' ,'services' , 'stores' ];
              this.searchSelect=storedForm?.type;
            }
            if(storedForm?.is_promoted) {
              this.types=['products' ,'services' , 'stores' ];
              this.searchSelect='stores';
            }
          }
         
          break ;
        }
        default : {
         this.types=['products' ,'services' , 'stores'];
         this.searchSelect = 'products' ;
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
  }

  ngOnInit(): void {
    this.filterList();
  }

  ///////////////////////// Mega Menu Filter ///////////////////////////////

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
 
  public selectedValue:any;
  filterTopbar(type:any , obj:any){
    this.selectedValue=obj?.id
    this.filter_service.setRefreshTitle({title:type,value:obj?.name})
    this.filter_service.setSideFilterRefresh({title:type,value:obj?.name})
    switch(type){
      case 'category' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { category:obj?.id,search:this.searchText}}); 
          return ;
        }
        else {
          this.router.navigate(['/filter'], {queryParams: { category:obj?.id} });  
        }
        break ;
      }
      case 'occasion' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id,search:this.searchText}}); 
          return ;
        }
        else {
          this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id} });  
        }
        break ;
      }
       
    }
  }
 
  onChangeSearch(value:any){
    this.searchArr = this.results.filter((val:any) => {
      val.toLowerCase().includes(value)
    })
   
    if(value==' ') {
      this.showResults=false;
      this.searchText=''
      this.top_service.setPublicSearchRefresh('')
    }
    else {
      this.searchText=value
      this.top_service.setPublicSearchRefresh(value)
    }

    switch(this.searchSelect) {

      case 'products' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'products',search:this.searchText}}); //best_products
        }else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'products'} });  
        }
        break ;
      }
    
      case 'services' : {
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'services',search:this.searchText}}); //best_services
        }else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'services'} });  
        }
        break ;
      }

      case 'stores' : {
  
        if(this.searchText) {
          this.router.navigate(['/filter'], {queryParams: { type:'stores',search:this.searchText}}); //top_seller
        }else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { type:'stores'}});    
        }
        break ;
      } 

      case 'categories' : {
  
        if(this.searchText) {
         this.router.navigate(['/filter'], {queryParams: { category:this.selectedValue,search:this.searchText}}); 
        }else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { category:this.selectedValue}});    
        }
     
        break ;
      } 

      case 'occasions' : {
  
        if(this.searchText) {
         this.router.navigate(['/filter'], {queryParams: { occasion:this.selectedValue,search:this.searchText}}); 
        }else {
          this.top_service.setPublicSearchRefresh(null);
          this.router.navigate(['/filter'], {queryParams: { occasion:this.selectedValue}});    
        }
     
        break ;
      } 
     
    }
 
  }

  getHistoryValue(text:any) {
    this.searchText=text
    this.showResults=false;
   // console.log("text",text)
  }

  clearHistory(){
    alert('clearHistory')
  }

  geySelectedValue(event:any) {
    this.searchSelect=event
    console.log("dsdasdasd")
  }

 
  SearchFilter() {
   
    switch(this.searchSelect) {
      case 'products' : {
        this.router.navigate(['/filter'], {queryParams: { type:'best_products'} }); 
        break ;
      };
      case 'services' : {
        this.router.navigate(['/filter'], {queryParams: { type:'best_services'} });  
        break ;
      }
      case 'stores' : {
        this.router.navigate(['/filter'], {queryParams: { type:'top_seller'} });  
        break ;
      }
      
    }
 
    this.filter_service.setRefreshTitle({title:'search_results',value:null}) 
 
  }
}
