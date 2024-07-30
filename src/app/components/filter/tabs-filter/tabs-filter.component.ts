import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { FilterService } from '../../../services/filter.service';
import { ActivatedRoute,  Router, RouterModule } from '@angular/router';
 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [ CommonModule,MatTabsModule ,RouterModule],
  templateUrl: './tabs-filter.component.html',
  styleUrl: './tabs-filter.component.scss'
})
export class TabsComponent implements OnInit{

  statusLabel:any;
  statusIndex:any;
  count = 0; 
  matTabGroup!: any;
  searchText:any;
  occasion_id:any;
  constructor(private filter_service:FilterService , private route:ActivatedRoute , private router:Router){
    if(sessionStorage.getItem('tab')){
      this.matTabGroup=sessionStorage.getItem('tab')?.toString()
    }

    this.route.queryParams.subscribe((params:any) => {  
     this.occasion_id= Object.values(params)[0]

     if( Object.keys(params)[1] == 'search' && Object.values(params)[1]) {  
      this.searchText=Object.values(params)[1]
     }
     else {
      this.searchText=null
     }
    })
  }

  resetShowItem(event:any) {
    this.count++;
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
    sessionStorage.setItem("tab",this.statusIndex)
    this.filter_service.setTabRefresh(this.statusLabel)
    
    if(this.searchText) {  
      this.router.navigate(['/filter'], {queryParams: { 'occasion': this.occasion_id ,role:this.statusLabel } });  
    }
    else {
      this.router.navigate(['/filter'], {queryParams: { 'occasion': this.occasion_id ,search:this.searchText,role:this.statusLabel } });  
    }
       
    
  }

  ngOnInit(): void {
  
  }

}
