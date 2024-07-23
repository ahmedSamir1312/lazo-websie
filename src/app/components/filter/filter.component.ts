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
  public title:any='';
  public items:any =[]
 
 
  statusLabel:any;
  statusIndex:any;
  count =  0; 
  matTabGroup!: any;
  constructor(private filter_service:FilterService , private router:Router){

    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
     this.title=data 
    })

    this.filter_service.getRefreshResult().subscribe((items:any)=>{
      this.items=items 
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