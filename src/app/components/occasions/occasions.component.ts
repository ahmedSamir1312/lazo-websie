import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
 
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { PublicService } from '../services/public.service';
import { FilterService } from '../services/filter.service';

@Component({
  selector: 'app-occasions',
  standalone: true,
  imports: [HttpClientModule ,RouterModule],
  templateUrl: './occasions.component.html',
  styleUrl: './occasions.component.scss'
})
export class OccasionsComponent implements OnInit {
  occasions:any=[];
  constructor(private public_service:PublicService , private filter_service:FilterService , private router:Router) {}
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
    this.filter_service.setRefreshTitle({title:'occasion',value:occasion_name })
    this.router.navigate(['/filter'], {queryParams: { 'occasion': occasion_id } });   
    this.public_service.setPublicSearchRefresh(true);
   }
}
 