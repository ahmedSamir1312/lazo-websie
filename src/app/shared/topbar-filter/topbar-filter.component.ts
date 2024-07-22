import { Component, ElementRef,  OnInit, ViewChild } from '@angular/core';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import {MatMenuModule } from '@angular/material/menu';
 
import {MatIconModule} from '@angular/material/icon';
 
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { PublicService } from '../../components/services/public.service';
import { FilterService } from '../../components/services/filter.service';
@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [ CommonModule,CollapseModule , MatMenuModule , MatIconModule , HttpClientModule ,RouterModule],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss'
})
export class TopbarFilterComponent implements OnInit {
 @ViewChild('search',{static:false}) search!:ElementRef;
  categories:any=[];
  occasions:any=[]

  constructor(private public_service:PublicService , private filter_service:FilterService , private router:Router ) {}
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

  Search() {
    // console.log("search" , this.search.nativeElement.value)
  }

   
  filterTopbar(type:any , obj:any){
   
  
  
    switch(type){
      case 'category' : {
    
       this.router.navigate(['/filter'], {queryParams: { category: obj?.id } });  
       this.filter_service.setRefreshTitle({title:type,value:obj?.name,id:[obj?.id]})
        break ;
      }
      case 'occasion' : {
 
       this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id } });  
       this.filter_service.setRefreshTitle({title:type,value:obj?.name,id:[obj?.id]})
       this.filter_service.setSideFilterRefresh({title:type,value:obj?.name,id:[obj?.id]})
      // this.filter_service.setSideFilterRefresh({title:type,value:obj?.name,id:[obj?.id]})
       break ;
      }
       
    }

  }
}
