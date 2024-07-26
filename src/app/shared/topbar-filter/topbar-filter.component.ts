import { Component, ElementRef,  OnInit, ViewChild } from '@angular/core';
import { CommonModule, LocationStrategy } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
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
  searchSelect:any="products"
  searchText:any='';
  searchArr:any=[];
  cancelSearch!:boolean;
  constructor(private public_service:PublicService , private filter_service:FilterService , private router:Router ,private location: LocationStrategy) {
 
    // this.location.onPopState(() => {
    //    if(this.router.url.split('?')[0]=='/filter') {
    //     this.searchText=' '
    //    }
    // });


    this.public_service.getPublicSearchRefresh().subscribe((res)=>{
      console.log("reset search",res)
      if(res) {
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

  filterTopbar(type:any , obj:any){
  // this.searchText='';
  //this.public_service.setPublicSearchRefresh(true);
    switch(type){
      case 'category' : {
       this.filter_service.setRefreshTitle({title:type,value:obj?.name})
      this.router.navigate(['/filter'], {queryParams: { category: obj?.id } });  
      // if(this.searchText) {
      //   this.router.navigate(['/filter'], {queryParams: { category: obj?.id,search:this.searchText}}); 
      // }else {
      //   this.router.navigate(['/filter'], {queryParams: { category: obj?.id} });  
      // }
        break ;
      }
      case 'occasion' : {
       this.filter_service.setRefreshTitle({title:type,value:obj?.name})
      this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id } });  
      // if(this.searchText) {
      //   this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id,search:this.searchText}}); 
      // }else {
      //   this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id} });  
      // }
       break ;
      }
       
    }
  }

 /////////////////////////Search Filter ///////////////////////////////////
  onChangeSearch(value:any){
   this.searchArr = this.results.filter((val:any) => {
      val.toLowerCase().includes(value)
    })
    
    if(value==' ') {
      this.showResults=false
  }

  console.log("select value", this.searchSelect)
  console.log("input value" , this.searchText)
  switch(this.searchSelect) {
    case 'products' : {
      if(this.searchText) {
        this.router.navigate(['/filter'], {queryParams: { type:'best_products',search:this.searchText}}); 
      }else {
        this.router.navigate(['/filter'], {queryParams: { type:'best_products'} });  
      }
    //  this.filter_service.setRefreshTitle({title:'best_products',value:null})
      break ;
    };
    case 'services' : {
   
      if(this.searchText) {
        this.router.navigate(['/filter'], {queryParams: { type:'best_services',search:this.searchText}}); 
      }else {
        this.router.navigate(['/filter'], {queryParams: { type:'best_services'} });  
      }
     // this.filter_service.setRefreshTitle({title:'best_services',value:null})
      break ;
    }
    case 'stores' : {

      if(this.searchText) {
        this.router.navigate(['/filter'], {queryParams: { type:'top_seller',search:this.searchText}}); 
      }else {
        this.router.navigate(['/filter'], {queryParams: { type:'top_seller'}});    
      }
    //  this.filter_service.setRefreshTitle({title:'top_seller',value:null})
      break ;
    }
   
  }
   //this.searchText=' '
  // console.log("this.searchArr",this.searchArr)
  }

  getHistoryValue(text:any) {
    this.searchText=text
    this.showResults=false;
    console.log("text",text)
  }

  clearHistory(){
    alert('clearHistory')
  }

  geySelectedValue(event:any) {
    this.searchSelect=event
  }

  //best_products best_services top_seller
  SearchFilter() {
    console.log("select value", this.searchSelect)
    console.log("input value" , this.searchText)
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
   
  
    //this.filter_service.setRefreshTitle({title:type,value:obj?.name})
  

  }
}
