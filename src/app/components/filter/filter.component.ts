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
 
  constructor(private filter_service:FilterService , private router:Router){
//      this.router.events.subscribe(event => {
//      if (event instanceof NavigationStart) {
//         console.log("NavigationEnd NavigationEnd")
//   } 
// })
    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
     this.title=data 
      
    //  if(data) {
    //   console.log("getRefreshResult ",{type:data?.value,id:[data?.id]})
    //   this.filter_service.setSideFilterRefresh({type:data?.value,id:[data?.id]})
    // }
    
    })

    this.filter_service.getRefreshResult().subscribe((items:any)=>{
      this.items=items 
     // console.log("getRefreshResult" ,items)
    })

  } 
  ngOnInit(): void {
     
   
  }
  
} 
