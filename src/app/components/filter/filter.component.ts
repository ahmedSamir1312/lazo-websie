import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SideFilterComponent } from '../../shared/side-filter/side-filter.component';
import { FilterService } from '../services/filter.service';
import { CommonModule } from '@angular/common';
import { ProductComponent } from '../../shared/product/product.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { TabsComponent } from '../tabs/tabs.component';
// import { MatPaginatorModule } from '@angular/material/paginator';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { TopService } from '../services/top.service';
import { map } from 'rxjs';
import { PublicService } from '../services/public.service';
@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule,RouterModule ,SideFilterComponent ,ProductComponent ,InfiniteScrollModule,TabsComponent,MatTabsModule],
  templateUrl: './filter.component.html', 
  styleUrl: './filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class FilterComponent implements OnInit {
  public address:any='';
  public sub_address:any='';
  public address_result:any ;
 
  public showItems:boolean=false ;
  filter_result:any=[];
  tabValue:any;
  values:any=[];
  public searchInputValue:any;


  @Input() pageIndex:number =1;
  paginator:any=100;
  throttle = 300;
  scrollDistance = 2;
  scrollUpDistance = 2;
  scrollIndex:number=0;
  arrIndx:number=0;
  
  refreshSideBarTitle:boolean=false
  occasionTobBarTitle:boolean=false
  constructor(private filter_service:FilterService ,private public_service:PublicService ,private top_service:TopService , private router:Router ,private route:ActivatedRoute){

    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
      this.address_result=data?.title ;
      if(this.address_result=='top_seller' || this.address_result=='best_products'|| this.address_result=='best_services' || this.address_result=='search_results' || this.address_result=='filter_result' || this.address_result=='stores' || this.address_result=='products' ||  this.address_result=='services') {
        let new_title=this.address_result.split('_')
        this.address =new_title[0]+' '+(new_title[1] ? new_title[1] : '')
        this.sub_address='';
      }
      else {
        this.address=this.address_result;
        this.sub_address=data?.value ;
      }
     
    })
 
    this.filter_service.getTabRefresh().subscribe((res:any)=>{  // from main filter change tab in occasion case
      if(res) {
        this.tabValue=res
      }
     else {
      if(sessionStorage.getItem("tab") !=null) {
        switch (sessionStorage.getItem("tab")) {
          case '0' : {
            this.tabValue='products';
            break ;
          } ;
          case '1' : {
            this.tabValue='services';
            break ;
          } ;
        }
      }
      else {
        this.tabValue='products'
      }
     }  
    });
  
    this.top_service.getPublicSearchRefresh().subscribe((res)=>{
      if(res) {
        this.searchInputValue=res;
      }
      else {
        this.searchInputValue=null
      }
    })  
   
    this.route.queryParams.subscribe((params:any) => {  
     
      if(Object.keys(params).length==0) { //in case of no query params 
        this.filter_service.setRefreshTitle({title:'products',value:null})
        this.filterProductService({page:1, type:'products',from_web:1 , limit:16})
      }

      else {
        this.values=Object.values(params)  
        this.values=[Number(...this.values)]
    
        if( Object.keys(params)[1] == 'search' && Object.values(params)[1]) {  // to get search input from params in case of reload
          this.searchInputValue=Object.values(params)[1]
          this.top_service.setPublicSearchRefresh(this.searchInputValue)

          this.filter_service.setRefreshTitle({title:'search_results' ,value:null})
        }
      
        if(Object.keys(params)[0]!='type'){ 

          switch(Object.keys(params)[0]){ 

            case 'category': {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.filterSellers({categories_ids:this.values ,from_web:1 ,search_by_name:(this.searchInputValue?this.searchInputValue:null)})
              break ;
            };
          
            case 'occasion': {
              this.occasionTobBarTitle=true;
              this.refreshSideBarTitle=false;
              this.filterProductService({occasions_ids:this.values , type:this.tabValue,from_web:1  , search_by_name:(this.searchInputValue?this.searchInputValue:null)})
              break ;
            };
          
            case 'web': { 
              this.refreshSideBarTitle=true;
              this.occasionTobBarTitle=false;
              this.filter_service.setRefreshTitle({title:'filter_result', value:null})
              let storedWeb:any = sessionStorage.getItem('web');

              if(storedWeb) {
              
                let storedForm=JSON.parse(storedWeb)  
            
                if( storedForm.type) {  
                  this.filterProductService( storedForm)
                }
                else {
                  this.filterSellers(storedForm) 
                }

              }
              break ;
            }
          }
        }

        else { 
 
          if(!this.searchInputValue) {
          //   this.filter_service.setRefreshTitle({title:'search_results' ,value:null})
          // }

          // else {
             this.filter_service.setRefreshTitle({title:Object.values(params)[0],value:null})
          }
          
          switch(Object.values(params)[0]) { 
          
            case 'top_seller' :
            case 'stores' : {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.filterSellers({page:1 ,from_web:1  , limit:16, search_by_name: this.searchInputValue? this.searchInputValue:null})
              break ;
            }; 
          
            case 'best_products' :
            case 'products' : {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.filterProductService({page:1, type:'products',from_web:1  ,search_by_name: this.searchInputValue? this.searchInputValue:null})
              break ;
            };
          
            case 'best_services' :
            case 'services' :  {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.filterProductService({page:1, type:'services',from_web:1  ,search_by_name: this.searchInputValue? this.searchInputValue:null})
              break ;
            }
          }
        }
      }
    });

  } 

  ngOnInit(): void {
  } 
  
  filterSellers(form:any) {
    this.filter_service.filterTopSeller(form).subscribe((res:any)=>{
      if(res.data.providers) {
        this.filter_result=res?.data?.providers['data'] 

        if(!this.refreshSideBarTitle) {
          this.filter_service.setRefreshTitle({title:'category', value:res?.data?.category_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
        }else {
          this.filter_service.setRefreshTitle({title:'filter_result', value:null})
        }
      
      }
      else {
        this.filter_result=res?.data['data']
      }
   }) 
  }

  filterProductService(form:any) {
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
      switch(form?.type) {
        case 'products': {
          this.filter_result=res?.data?.products['data'] ;
          break ;
        };
        case 'services': {
          this.filter_result=res?.data?.services['data'] ;
          break ;
        }
      }

      if(!this.refreshSideBarTitle && this.occasionTobBarTitle) {
        this.filter_service.setRefreshTitle({title:'occasion',value:res?.data?.occasion_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
      }
      else if (this.refreshSideBarTitle && !this.occasionTobBarTitle) {
        this.filter_service.setRefreshTitle({title:'filter_result', value:null})
      }
     
    })
  }
 
  ////////////////////////////////////////////////////////////////////////

  getMoreItems(){}
 
  onScrollDown(event:any) {
    this.scrollIndex+=1
    this.arrIndx+=15
    console.log("scrolled down!", this.scrollIndex)
    //this.newFunc(this.scrollIndex)
    
  }

  onPaginateChange(event:any){
    this.pageIndex=event.pageIndex+1
    console.log("onPaginateChange",event,this.pageIndex)
    console.log(this.pageIndex)
    // this.getBestProducts()
  }  
} 