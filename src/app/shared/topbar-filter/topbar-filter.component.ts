import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import {MatMenuModule, MatMenuTrigger} from '@angular/material/menu';
import { AutoFocusDirective } from '../../directives/auto-focus.directive';
import {MatIconModule} from '@angular/material/icon';
import { PublicService } from '../../public.service';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [ CommonModule,CollapseModule , MatMenuModule , MatIconModule,AutoFocusDirective],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss'
})
export class TopbarFilterComponent implements OnInit {
 @ViewChild('search',{static:false})search!:ElementRef;
  categories:any=[];
  occasions:any=[]

  constructor(private public_service:PublicService) {}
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
}
