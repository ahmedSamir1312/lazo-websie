import { Component , OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { map } from 'rxjs';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AccordionRotateImageDirective } from '../../directives/accordion-rotate-image';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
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
  tabValue:any
  searchSelection:any
  values:any=[]

  public searchInputValue:any=''
  constructor(private public_service:PublicService ,private filter_service:FilterService ,private formBuilder:FormBuilder , private route:ActivatedRoute ,private router:Router) {
    // this.filter_result = [] ;
    this.categoryList();
    this.occasionsList();

    const cats = this.categories.map((control:any) => this.formBuilder.control(false));
    const occa = this.occasions.map((control:any) => this.formBuilder.control(false));
    const rate = this.rates.map((control:any) => this.formBuilder.control(false));

    this.form = this.formBuilder.group({ 
        price_from:[null,Validators.required],
        price_to:[null,Validators.required],
        is_promoted:[0,Validators.required],
        categories_ids: this.formBuilder.array(cats), 
        occasions_ids: this.formBuilder.array(occa), 
        ratings:this.formBuilder.array(rate),
    })
    
    this.filter_service.getTabRefreshRefresh().subscribe((res:any)=>{ 
      this.tabValue=res
      if(this.tabValue) {
        this.filterProductService({occasions_ids:this.values, type:this.tabValue,from_web:1})
      }
      else {
        if(sessionStorage.getItem("tab") !=null) {
          switch (sessionStorage.getItem("tab")) {
            case '0' : {
              this.tabValue='products';
              break ;
            } ;
            case '1' : {
              this.tabValue='services';
              break ;
            } ;
          }
        }
        else {
          this.tabValue='products'
        }
      }  
    });

    this.route.queryParams.subscribe((params:any) => {  
      if(Object.values(params)[1]) { // for search word
        this.searchInputValue=Object.values(params)[1]
        console.log("Search",this.searchInputValue)
      }
     
      if(Object.keys(params)[0]!='type'){  // (filter for) => category / occasion  
        this.values= Object.values(params).map((i) => Number(i));
        switch(Object.keys(params)[0]){ 
          case 'category': {
            this.type_field='category';
            this.rolecategories=this.values
            this.form.patchValue({
              price_from:null,
              price_to:null
            }) 
            // there is no side filter for categories in case there is category queryParam
            // this.form.controls['categories_ids'].reset()
            this.filterSellers({categories_ids:this.values ,from_web:1})
          break ;
          };
          case 'occasion': {
            this.form.patchValue({
              is_promoted:null
            })
            this.form.controls['occasions_ids'].reset()
            this.type_field='occasion';
            this.roleoccasions=this.values
            this.filterProductService({occasions_ids:this.roleoccasions, type:this.tabValue,from_web:1})
            break ;
          }
        }
        this.patchValue();
      }

      else { // (filter for) => top_seller / best_products / best_services /search_results

        this.form.reset() ;
        this.filter_service.setRefreshTitle({title:Object.values(params)[0],value:null})

        switch(Object.values(params)[0]) {
          case 'top_seller' : {
            this.type_field ='top_seller' ;
            this.form.patchValue({
              price_from:null,
              price_to:null
            }) 
            this.filterSellers({page:1 ,from_web:1 , search_by_name: this.searchInputValue? this.searchInputValue:null})
            break ;
          };
          case 'best_products' : {
            this.type_field ='best_products' ;
            this.searchSelection ='products';
            this.form.patchValue({
              is_promoted:null
            })
            this.filterProductService({page:1, type:'products',from_web:1  , search_by_name: this.searchInputValue? this.searchInputValue:null})
            break ;
          };
          case 'best_services' : {
            this.type_field ='best_services' ;
             this.searchSelection ='services'
            this.form.patchValue({
              is_promoted:null
            })
            this.filterProductService({page:1, type:'services',from_web:1  , search_by_name: this.searchInputValue? this.searchInputValue:null})
            break ;
          }
        }
      }
    });
  } 
 
 
  ngOnInit(): void {
  }
 

  filterSellers(form:any) {
    this.filter_service.filterTopSeller(form).subscribe((res:any)=>{
 
    //  if(Object.keys(form)[0]=='categories_ids') {
    //     this.filter_result=res?.data?.providers['data'] 
    //     // this.filter_service.setRefreshResult(this.filter_result)
    //     this.filter_service.setRefreshTitle({title:this.type_field , value:res?.data?.category_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
        
    //   }
    //  else {
    //    this.filter_result=res?.data['data']
    //    this.filter_service.setRefreshResult(this.filter_result)  
    //   }

     //this.filter_service.setRefreshResult(this.filter_result)  

     if(res?.data?.providers=='undefined') {
       this.filter_result=res?.data?.providers['data'] 
      // this.filter_service.setRefreshResult(this.filter_result)
      this.filter_service.setRefreshTitle({title:this.type_field , value:res?.data?.category_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
      
    }
    else {
     this.filter_result=res?.data['data']
     this.filter_service.setRefreshResult(this.filter_result)  
    }

    //  console.log("topppp selller 222",this.filter_result)
    })
  }

  filterProductService(form:any) {
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
      switch(form?.type) {
        case 'products': {
          this.filter_result=res?.data?.products['data'] ;
          break ;
        };
        case 'services': {
          this.filter_result=res?.data?.services['data'] ;
          break ;
        }
      }

      this.filter_service.setRefreshResult(this.filter_result)

      if(Object.keys(form)[0]=='occasions_ids') {
        this.filter_service.setRefreshTitle({title:this.type_field,value:res?.data?.occasion_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
      }
     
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
    })
  }

  applyForm() {
   
    const selectedCategories= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i].id : null).filter((value:any) => value !== null);
    const selectedOccasions= this.form.value.occasions_ids.map((checked:any, i:any) => checked ? this.occasions[i].id : null).filter((value:any) => value !== null);
    const selectedRatings= this.form.value.ratings.map((checked:any, i:any) => checked ? this.rates[i]: null).filter((value:any) => value !== null);
    let sendForm = {
      categories_ids:selectedCategories, // don't change sendForm arrange we will send categories_ids first if it exists
      occasions_ids:selectedOccasions,
      ratings:selectedRatings,
      is_promoted:this.form.value.is_promoted,
      price_from : this.form.value.price_from ,
      price_to : this.form.value.price_to ,
      type:null,
      page:1,
      from_web:1,
      search_by_name:this.searchInputValue?this.searchInputValue:null
    }

    // if(this.type_field=='occasion' || this.type_field=='best_products' || this.type_field=='best_services') {
    //   sendForm.type=this.tabValue 
    // }
    
    console.log("sendForm",sendForm)
    switch(this.type_field) {
      case 'occasion' :  {
        sendForm.type=this.tabValue  //get type from tabs
        this.filterProductService(sendForm) 
        break ;
      };
      case 'best_products' :
      case 'best_services' :{
          sendForm.type=this.searchSelection   //get type from select box
          this.filterProductService(sendForm) 
        //  this.router.navigate(['/filter'])
          //.then(()=>{
            this.searchInputValue=null ;
          //  this.public_service.setPublicSearchRefresh(true);
        //  }) 
         break ;
      };
       
      case 'category' :  
      case 'top_seller': {
      //  this.router.navigate(['/filter'])
        //.then(()=>{
         // this.searchInputValue=null ;
       //   this.public_service.setPublicSearchRefresh(true);
       // }) 
        this.filterSellers(sendForm) 
        break ;
      };
    }
   
    // this.form.reset()  ; sendForm={}
  }

  resetForm(){
  //  this.public_service.setPublicSearchRefresh(true);
    this.form.reset();
    console.log(this.form.value)
  }
} 