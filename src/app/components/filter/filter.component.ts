import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SideFilterComponent } from '../../shared/side-filter/side-filter.component';
import { FilterService } from '../services/filter.service';
import { CommonModule } from '@angular/common';
import { ProductComponent } from '../../shared/product/product.component';
import { Router, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
 
@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule,RouterModule ,SideFilterComponent ,ProductComponent ,MatTabsModule],
  templateUrl: './filter.component.html', 
  styleUrl: './filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class FilterComponent implements OnInit {
  public address:any='';
  public sub_address:any='';
  public items:any =[]
 
  public showItems:boolean=false ;
 
  statusLabel:any;
  statusIndex:any;
  count =  0; 
  matTabGroup!: any;
  constructor(private filter_service:FilterService , private router:Router){

    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
      if(data.title=='top_seller' || data?.title=='best_products'|| data?.title=='best_services' || data?.title=='search_results') {
       let new_title=data?.title.split('_')
       this.address =new_title[0]+' '+new_title[1]
       this.sub_address='';
      }
      else {
        this.address=data?.title ;
        this.sub_address=data?.value ;
      }
     
    })

    this.filter_service.getRefreshResult().subscribe((items:any)=>{
      if(items && items.length!=0) {
        this.showItems=true
        this.items=items 
      }
      else {
        this.showItems=false
      }
     // console.log("getRefreshResult" ,items)
    })

    if(sessionStorage.getItem('tab')){
      this.matTabGroup=sessionStorage.getItem('tab')?.toString()
    }

  } 

  ngOnInit(): void {
     
  }
  
  resetShowItem(event:any) {
    this.count++;
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    sessionStorage.setItem("tab",this.statusIndex)
    this.filter_service.setTabRefreshRefresh(this.statusLabel)
  }
} 