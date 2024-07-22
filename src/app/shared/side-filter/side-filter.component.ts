import { Component, Input, input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { map } from 'rxjs';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AccordionRotateImageDirective } from '../../directives/accordion-rotate-image';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../components/services/public.service';
import { FilterService } from '../../components/services/filter.service';

@Component({
  selector: 'app-side-filter',
  standalone: true,
  imports: [ CommonModule ,MatCheckboxModule,AccordionModule , FormsModule , ReactiveFormsModule ,AccordionRotateImageDirective , RouterModule],
  templateUrl: './side-filter.component.html',
  styleUrl: './side-filter.component.scss'
})
export class SideFilterComponent implements OnInit {
  categories:any=[];
  occasions:any=[];
  rates:any=['1/5','2/5','3/5','4/5','5/5']
  form!:FormGroup;
  rolecategories:any = [] // [1, 2];
  roleoccasions:any= [] //[1,5]
  public type_field:any='' ;
  public type_value:any=''
  filter_result:any=[]
  test:boolean=false
  // @Input('sidebar') sidebar:any;
  constructor(private public_service:PublicService ,private filter_service:FilterService ,private formBuilder:FormBuilder , private route:ActivatedRoute ,private router:Router) {
     
    // console.clear()
//     this.router.events.subscribe(event => {
//       if (event instanceof NavigationStart) {
//          console.log("NavigationEnd NavigationEnd")
//    } 
//  })
this.categoryList();
this.occasionsList();



const cats = this.categories.map((control:any) => this.formBuilder.control(false));
const occa = this.occasions.map((control:any) => this.formBuilder.control(false));
const rate = this.rates.map((control:any) => this.formBuilder.control(false));

   this.form = this.formBuilder.group({ 
        price_from:[null,Validators.required],
        price_to:[null,Validators.required],
        is_promoted:[1,Validators.required],
        categories_ids: this.formBuilder.array(cats), 
        occasions_ids: this.formBuilder.array(occa), 
        ratings:this.formBuilder.array(rate),
      })

     this.route.queryParams.subscribe((params:any) => { //.filter((params:any) => params.order)
      console.log("route changesssss")
      this.test=true
      // this.filter_service.getSideFilterRefresh().subscribe((items:any)=>{
      //   console.log("side side" ,items)
      //   // if(items) {
      //   //   this.rolecategories=items?.id 
      //   // }
      //  }) 
        let values:any[]= Object.values(params).map((i) => Number(i));
        console.log("params", values); 
    
          switch(Object.keys(params)[0]){ 
            case 'category': {
              this.form.controls['categories_ids'].reset()
              this.type_field='category';
              this.rolecategories=values  //  because there is no side filter for categories in case there is category param
              this.filterSellers({categories_ids: this.rolecategories ,from_web:1})
            break ;
            };
            case 'occasion': {
              this.form.controls['occasions_ids'].reset()
              this.type_field='occasion';
              this.roleoccasions=values
              this.filterProductService({occasions_ids:this.roleoccasions, type:'products',from_web:1})
              break ;
              }
          }
          console.log(", this.roleoccasions this.roleoccasions this.roleoccasions this.roleoccasions this.roleoccasions")
          this.patchValue();
      });
      

   

      //  this.filter_service.getSideFilterRefresh().subscribe((res:any)=>{
      //   console.log("res ",res )
      //  switch(res?.title){ 
      //     case 'category': {
      //     this.type_field='category';
      //       this.rolecategories=res?.id;
      //      this.filterSellers({categories_ids: this.rolecategories ,from_web:1})
         
      //     break ;
      //      };
      //      case 'occasion': {
           
      //      this.type_field='occasion';
      //       this.roleoccasions=res?.id;
      //      this.filterProductService({occasions_ids:this.roleoccasions, type:'products',from_web:1})
        
      //      break ;
      //     }
      //  }
         
       
      // })

     
    
    
   ///////////////////////////////////////////////////////
   
  //  console.log("sidebar sidebar sidebar",this.sidebar)
  } 
 
  ngOnInit(): void {

 

    
 
    if(this.type_field!='seller') {
      this.form.patchValue({
        is_promoted:null
      })
    }
    else if (this.type_field=='seller'){
      this.form.patchValue({
        price_from:null,
        price_to:null
      }) 
    }
  }
 

  filterSellers(form:any) {
    this.filter_service.filterTopSeller(form).subscribe((res:any)=>{
     this.filter_result=res?.data?.providers['data']
     this.filter_service.setRefreshResult(this.filter_result)
      // this.filter_service.setRefreshTitle({title:this.type_field , value:res?.data?.category_name})
    })
  }

  filterProductService(form:any) {
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
      this.filter_result=res?.data?.products['data']
      this.filter_service.setRefreshResult(this.filter_result)
      // this.filter_service.setRefreshTitle({title:this.type_field,value:res?.data?.occasion_name})
    })
  }

  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
     // console.log("Filter Categories",this.categories)
    })
  }

  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    // console.log("Filter Occasions",this.occasions)
    })
  }
 
  //////////////////////////////
  get Categories():any {
    return this.form.get('categories_ids') as FormArray;
  }

  get Occasions():any {
    return this.form.get('occasions_ids') as FormArray;
  }

  get Rates():any {
    return this.form.get('ratings') as FormArray;
  }
  
  patchValue() {

    this.categories.map((perm:any, i:any) => {
      if (this.rolecategories.indexOf(perm.id) !== -1) {
        this.Categories.at(i).patchValue(true)
      }
    })

    this.occasions.map((perm:any, i:any) => {
      if (this.roleoccasions.indexOf(perm.id) !== -1) {
        this.Occasions.at(i).patchValue(true)
      }
      console.log("roleoccasions",this.roleoccasions)
    })
 
  }

  applyForm() {
    const selectedCategories= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i].id : null).filter((value:any) => value !== null);
    const selectedOccasions= this.form.value.occasions_ids.map((checked:any, i:any) => checked ? this.occasions[i].id : null).filter((value:any) => value !== null);
    const selectedRatings= this.form.value.ratings.map((checked:any, i:any) => checked ? this.rates[i]: null).filter((value:any) => value !== null);
    let sendForm = {
      is_promoted:this.form.value.is_promoted,
      price_from : this.form.value.price_from ,
      price_to : this.form.value.price_to ,
      categories_ids:selectedCategories,
      occasions_ids:selectedOccasions,
      ratings:selectedRatings
    }
  console.log("sendForm",sendForm)
    // this.router.navigate(['/filter'] );  
    // this.form.reset()
  }

  resetForm(){
    this.form.reset();
    // console.log(this.form.value)
  }
} 