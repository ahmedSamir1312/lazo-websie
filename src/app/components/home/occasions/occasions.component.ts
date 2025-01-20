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
  selector: 'app-occasions',
  standalone: true,
  imports: [HttpClientModule  ,RouterModule ,CommonModule ,TranslateModule],
  templateUrl: './occasions.component.html',
  styleUrl: './occasions.component.scss'
})
export class OccasionsComponent implements OnInit {
  occasions:any=[];
  searchText:any;
  constructor(private public_service:PublicService , private filter_service:FilterService ,private top_service:TopService , private router:Router) {
    this.top_service.getPublicSearchRefresh().subscribe((res:any)=>{
     // console.log("res",res) 
      if(res){
        this.searchText=res
      }
     })
  }

  ngOnInit(): void {
    this.occasionsList();
  }
 
  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    //  console.log("homeOccasions",this.occasions)
    })
  }

  filterHomePage(occasion_name:any , occasion_id:any){
   // console.log(this.searchText)
    this.filter_service.setRefreshTitle({title:'occasion',value:occasion_name })
  
    // if(this.searchText) {
    //   this.router.navigate(['/filter'], {queryParams: { 'occasion': occasion_id ,search:this.searchText} });  
    // }else {
      this.router.navigate(['/filter'], {queryParams: { 'occasion': occasion_id } });   
      this.top_service.setPublicSearchRefresh(null);
    //}
  }
}
 