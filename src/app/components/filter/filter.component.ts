import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SideFilterComponent } from '../../shared/side-filter/side-filter.component';
import { FilterService } from '../services/filter.service';
import { CommonModule } from '@angular/common';
import { ProductComponent } from '../../shared/product/product.component';
import { NavigationEnd, NavigationStart, Router, RouterModule } from '@angular/router';
 
 
@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule,SideFilterComponent ,ProductComponent ,RouterModule],
  templateUrl: './filter.component.html', 
  styleUrl: './filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class FilterComponent implements OnInit {
  public title:any='';
  public items:any =[]
  public sidebar:any;
  constructor(private filter_service:FilterService , private router:Router){

    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
     this.title=data 
      console.log("data",data)
   })

    this.filter_service.getRefreshResult().subscribe((items:any)=>{
      this.items=items 
     // console.log("getRefreshResult" ,items)
    })

    // this.filter_service.getSideFilterRefresh().subscribe((items:any)=>{
    //  console.log("side side" ,items)
    // })

     

  } 
  ngOnInit(): void {
     
   
  }
  
} 