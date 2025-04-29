import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { StoreCategoriesProductsComponent } from '../store-categories-products/store-categories-products.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { SearchByNamePipe } from '../../../../pipes/search-by-name.pipe';
import { ReadMoreDescriptionComponent } from '../../../../shared/read-more-description/read-more-description.component';
import { RatingReviewComponent } from '../../product-details/rating-review/rating-review.component';
import { TranslateModule } from '@ngx-translate/core';
import { FilterStoreCategoriesComponent } from '../filter-store-categories/filter-store-categories.component';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { FilterService } from '../../../../services/filter.service';
import { DetailsService } from '../../../../services/details.service';
import { NgxSpinnerService } from 'ngx-spinner';
  
 
@Component({
  selector: 'app-seller-details',
  standalone: true,
  imports: [CommonModule ,TranslateModule,RouterModule ,FormsModule, MatButtonModule, MatMenuModule , ReactiveFormsModule ,NgSelectModule,MatTabsModule,StoreCategoriesProductsComponent ,ReadMoreDescriptionComponent ,RatingReviewComponent , FilterStoreCategoriesComponent],
  templateUrl: './seller-details.component.html',
  styleUrl: './seller-details.component.scss',
 
})

export class SellerDetailsComponent implements OnInit {
  public reciever:boolean=false ;
  public checked_categories:any=[];
  public id:any= this.route.snapshot.params['id'];
  public type:any ;
  public details:any ;
  public categories:any=[]
  statusIndex:any;
  matTabGroup:any =this.route.snapshot.params['type']
  public form!: FormGroup;
  public feedBack:any ;
  searchText:any ;
  searchArr:any=[]
  
  isMobile:boolean=false;
  constructor(private route:ActivatedRoute , private router:Router , private formbuilder:FormBuilder , private observer:BreakpointObserver , private details_service:DetailsService) {
    this.observer.observe(['(max-width:800px)'] ).subscribe((screenSizes: any) => {  
        if (screenSizes.matches) { 
          this.isMobile=true;
        }
        else {
          this.isMobile=false;
        }
      })
         

    switch(this.route.snapshot.params['type']) { 
      case '0' : {
        this.type='products' ;
        break;
      }
      case '1' : {
        this.type='services' ; 
        break;
      }
      case '2' : {
        this.type='reviews' ;
        break;
      }
    }

    this.details_service.getRefreshSideCategoriesFilter().subscribe((value:any)=>{
      if(value) {
        if(value?.selected && value?.selected.length!=0) {
          this.checked_categories=value?.selected
          this.reciever=value?.status
          sessionStorage.setItem('category_filter',JSON.stringify(this.checked_categories))
          // console.log("detaillllls",this.checked_categories , this.reciever)
        }
      }
      else if (value==null) {
        this.checked_categories=[]
        this.reciever=false
      }
    })
  }
 
  ngOnInit(): void {

    this.route.data.subscribe((res:any)=>{ 
       this.reciever=false 
      this.details= res?.data?.data ;
      this.categories=this.details?.categories ;
      
      if (this.type=='reviews'){
        this.feedBack=this.details
      }
    })  
  }
  

  isEmptyObject(obj:any) {
    return (obj && (Object.keys(obj).length!= 0));
  }
  
  resetShowItem(event:any) {
    this.statusIndex =event.index
    this.router.navigate(['/store',this.statusIndex,this.id] )
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  filterMenuToggle(event:any){
    this.details_service.setRefreshSideCategoriesFilter({status:true , items :this.categories})
  }

 
  getCategoriesFilter(event:any) {
    this.checked_categories=event.selected_categories;
    this.reciever =event.reciever;
  }

  ngOnDestroy() { 
     sessionStorage.removeItem('category_filter')
     this.details_service.setRefreshSideCategoriesFilter(null)
  }
}
