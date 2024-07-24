import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
 
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { PublicService } from '../services/public.service';
import { FilterService } from '../services/filter.service';
 
@Component({
  selector: 'app-category',
  standalone: true,
  imports: [HttpClientModule ,RouterModule ],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss',
 
})
export class CategoryComponent implements OnInit {  
  categories:any=[];
  constructor(private public_service:PublicService , private filter_service:FilterService , private router:Router) {}
  ngOnInit(): void {
   this.categoryList();
  }

  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
      //console.log("homeCategories",this.categories)
    })
  }
 

  filterHomePage(category_name:any , category_id:any){
    this.filter_service.setRefreshTitle({title:'category',value:category_name })
    this.router.navigate(['/filter'], {queryParams: { 'category': category_id}});  
    
    this.public_service.setPublicSearchRefresh(true);
   }
 
}
