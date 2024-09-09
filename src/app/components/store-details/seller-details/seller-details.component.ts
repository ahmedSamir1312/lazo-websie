import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { StoreCategoriesProductsComponent } from '../store-categories-products/store-categories-products.component';
import {MatMenuModule} from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { SearchByNamePipe } from '../../../pipes/search-by-name.pipe';
import { FilterService } from '../../../services/filter.service';
import { RatingReviewComponent } from '../../product-details/rating-review/rating-review.component';
import { ReadMoreDescriptionComponent } from '../../../shared/read-more-description/read-more-description.component';
import { timer } from 'rxjs';

@Component({
  selector: 'app-seller-details',
  standalone: true,
  imports: [CommonModule,RouterModule ,FormsModule, MatButtonModule, MatMenuModule , ReactiveFormsModule ,NgSelectModule,MatTabsModule,SearchByNamePipe,StoreCategoriesProductsComponent ,ReadMoreDescriptionComponent ,RatingReviewComponent],
  templateUrl: './seller-details.component.html',
  styleUrl: './seller-details.component.scss'
})

export class SellerDetailsComponent implements OnInit {
  public reciever:boolean=false ;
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

 
  constructor(private route:ActivatedRoute , private router:Router , private formbuilder:FormBuilder ,private viewPortScroller:ViewportScroller) {
    // this.viewPortScroller.scrollToPosition([0, 0]);
  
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
 
    const cats = this.categories.map((control:any) => this.formbuilder.control(false));

    this.form = this.formbuilder.group({
      categories_ids: this.formbuilder.array(cats), 
    });
  
  }
  
  resetShowItem(event:any) {
    this.statusIndex =event.index
    this.router.navigate(['/store',this.statusIndex,this.id])
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
 
  }
 
  get Categories():any {
    return this.form.get('categories_ids') as FormArray;
  }

  checked_categories:any=[];

  selectedFilterCategories :any=[];
  getCheckedValues(event:any) {
    this.checked_categories=[]
    const selectedCategories:any= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i].id : null).filter((value:any) => value !== null);
    selectedCategories.forEach((select:any) => {
      this.selectedFilterCategories=this.categories.filter((cat:any)=>{
        if(cat.id==select) {
          return cat ;
        }
      })
      this.checked_categories.push(...this.selectedFilterCategories)
      this.reciever=true ;
    })

    if(this.checked_categories.length==0) {
      this.checked_categories=this.categories
    }

  // console.log("checked_categories",this.checked_categories)
  
  }

  onChangeSearch(value:any){
    console.log("SSSS",value)
    this.searchArr = this.categories.filter((val:any) =>
      val.name.toLowerCase().includes(value)
    );
  }
  
}
