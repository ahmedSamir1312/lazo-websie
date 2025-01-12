import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
 
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { TopService } from '../../../services/top.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
 
@Component({
  selector: 'app-category',
  standalone: true,
  imports: [HttpClientModule ,RouterModule ,CommonModule,TranslateModule],
  templateUrl: './category.component.html', 
  styleUrl: './category.component.scss',
 
})
export class CategoryComponent implements OnInit {  
  categories:any=[];
  searchText:any;
  constructor(private public_service:PublicService , private filter_service:FilterService ,private top_service:TopService , private router:Router) {}
  ngOnInit(): void {

   this.categoryList();

   this.top_service.getPublicSearchRefresh().subscribe((res:any)=>{
    if(res){
      this.searchText=res
    }
   })
  
  }
 
  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
      //console.log("homeCategories",this.categories)
    })
  }
 

  filterHomePage(category_name:any , category_id:any){
    this.filter_service.setRefreshTitle({title:'category',value:category_name })
    // if(this.searchText) {
    //   this.router.navigate(['/filter'], {queryParams: { 'category': category_id,search:this.searchText} });  
    // }
    // else {
      this.router.navigate(['/filter'], {queryParams: { 'category': category_id}});  
      this.top_service.setPublicSearchRefresh(null);
   // }
  }
 
}
