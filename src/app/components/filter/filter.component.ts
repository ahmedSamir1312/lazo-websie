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
  public items:any =[]
  
  public showItems:boolean=false ;
  public result:any ;
 

  @Input() pageIndex:number =1;
  paginator:any=100;
 
  throttle = 300;
  scrollDistance = 2;
  scrollUpDistance = 2;
  scrollIndex:number=0;
  arrIndx:number=0;
  constructor(private filter_service:FilterService , private router:Router ,private route:ActivatedRoute){

    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
      this.result=data?.title ;
      if(this.result=='top_seller' || this.result=='best_products'|| this.result=='best_services' || this.result=='search_results' || this.result=='filter_result' || this.result=='stores' || this.result=='products' ||  this.result=='services') {
        let new_title=this.result.split('_')
        this.address =new_title[0]+' '+(new_title[1] ? new_title[1] : '')
        this.sub_address='';
      }
      else {
        this.address=this.result;
        this.sub_address=data?.value ;
      }
     
    })
    
    this.filter_service.getRefreshResult().subscribe((items:any)=>{
    //  console.log("getRefreshResult" ,items)
      if(items && items.length!=0) {
        this.showItems=true
        this.items=items 
      }
      else {
        this.showItems=false
      }
    
    })
  } 

  ngOnInit(): void {
  } 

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