import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import { DetailsService } from '../../../../services/details.service';
import { timer } from 'rxjs';

@Component({
  selector: 'filter-store-categories',
  standalone: true,
  imports: [CommonModule ,TranslateModule,RouterModule ,FormsModule, MatButtonModule, MatMenuModule , ReactiveFormsModule ,NgSelectModule,MatTabsModule],
  templateUrl: './filter-store-categories.component.html',
  styleUrl: './filter-store-categories.component.scss'
})
export class FilterStoreCategoriesComponent implements OnInit {
  public reciever:boolean=false ;
  @Input('data') data:any;
  form!:FormGroup;
  @Output() changeCategoriesEvent = new EventEmitter<any>();
  isMobile:boolean=false;
  categories:any=[]
  rolecategories:any =[]
  constructor (private formbuilder:FormBuilder , private observer:BreakpointObserver , private details_service:DetailsService) {
    this.form = this.formbuilder.group({
      categories_ids: this.formbuilder.array([]), 
    }); 

    this.observer.observe(['(max-width:800px)'] ).subscribe((screenSizes: any) => { //['(max-width:800px)'] // , Breakpoints.Small , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge 
      if (screenSizes.matches) { 
        // if (screenSizes.breakpoints[Breakpoints.XSmall] ) {  //  mobile and tablet 
          this.isMobile=true;
        // } 
      }
      else {
        this.isMobile=false;
      }
    })

    this.details_service.getRefreshSideCategoriesFilter().subscribe((value:any)=>{

      if(value!=null && typeof(value)!='boolean') {   
        if(value?.items && value?.items.length!=0) {
         this.categories =value?.items;
       
        }
        if(value?.selected && value?.selected.length!=0) {
         //console.log("selected",value?.selected)
           this.rolecategories=value?.selected//.map((item:any) => item.id)
          //  this.rolecategories=this.rolecategories.map((item:any) => item.id)
           timer(500).subscribe(()=>{
           
            this.patchValues()
           })
        
        
         
        }
      }
    })
  }

  patchValues() {
    this.categories.map((perm:any, i:any) => {
      // if (this.rolecategories.indexOf(perm.id) !== -1) {
      // console.log(this.categories[i]?.id == this.rolecategories[i]?.id)
        if (perm.id == this.rolecategories[i]?.id) {
        this.Categories.at(i).patchValue(true)

        // console.clear()
        // console.log("role categories", this.rolecategories)
        // console.log("categories_ids", this.categories)
        // console.log("categories_ids categories_ids categories_ids ",this.form.value.categories_ids)
      }
    })
    
  }

  
  ngOnInit(): void {
    this.reciever=false 
    if(this.data) {
      this.categories=this.data
      console.log("data",this.data) 
    }
   
    if(this.categories.length!=0) {
      const cats = this.categories.map((control:any) => this.formbuilder.control(false));
      this.form = this.formbuilder.group({
        categories_ids: this.formbuilder.array(cats), 
      }); 
    }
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
    this.details_service.setRefreshSideCategoriesFilter({status:true , items :this.categories , selected: this.checked_categories}) 
    this.changeCategoriesEvent.emit({selected_categories:this.checked_categories , reciever:this.reciever})
  // console.log("checked_categories",this.checked_categories)
  }


}
