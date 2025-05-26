import { CommonModule, LocationStrategy } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { TopService } from '../../../services/top.service';
import { map } from 'rxjs';

@Component({
  selector: 'topbar-categeory-occasion',
  standalone: true,
  imports: [ CommonModule ,FormsModule, TranslateModule, HttpClientModule ,RouterModule,CollapseModule , MatMenuModule , MatIconModule ,NgSelectModule, MatInputModule ], //, LocalSearchPipe
  templateUrl: './new-topbar-categeory-occasion.component.html',
  styleUrl: './new-topbar-categeory-occasion.component.scss'
})
export class NewTopbarCategeoryOccasionComponent implements OnInit {
  // @ViewChild('search',{static:false}) search!:ElementRef;
  // public modalRef?: BsModalRef;
  public categories:any=[];
  public occasions:any=[]
   
  // public types:any=['products' ,'services' , 'stores']
  // //  public types:any= [this.translate.instant('products') , this.translate.instant('services') , this.translate.instant('stores')]
  // public searchSelect:any="products"
  // public selectedValue:any;

  // public searchText:any='';
  // public searchArr:any=[];
  // public showHistoryList!:boolean;

  // public showResults:boolean=false;
  // public results:any= [] 

  constructor( private public_service:PublicService , private filter_service:FilterService , private top_service:TopService  ,public modalService: BsModalService, private route:ActivatedRoute , private router:Router ,private location: LocationStrategy , private translate:TranslateService) {
    // this.top_service.getPublicSearchRefresh().subscribe((res:any)=>{
    //   if(res) {
    //     this.searchText=res;
    //   }else {
    //     this.searchText='';
    //   }
    // })
 
     
  }
  hide:boolean=false ;
  @Output() categoryMenuEvent = new EventEmitter<boolean>();
  categoryMenuToggle(status:any) {
    this.categoryMenuEvent.emit(status);
    //console.log("notification",status)
  }

  ngOnInit(): void {
    this.filterList();
  }
   
  filterList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
      //console.log("categories",this.categories)
    })

    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
      this.occasions=occasions;
      //console.log("occasions",this.occasions)
    })

  }
 
  filterTopbar(type:any , obj:any){
    this.filter_service.setRefreshTitle({title:type,value:obj?.name})
    this.top_service.setTopFilterRefresh({title:type,value:obj?.name})
    
    switch(type){
      case 'category' : {
        this.top_service.setPublicSearchRefresh(null)
        this.router.navigate(['/filter'], {queryParams: { category:obj?.id} });  
        break ;
      }
      case 'occasion' : {
        this.top_service.setPublicSearchRefresh(null)
        this.router.navigate(['/filter'], {queryParams: { occasion: obj?.id} });  
        break ;
      }
    }
  }
   
}
