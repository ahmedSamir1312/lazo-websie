import { Component, EventEmitter , OnInit, Output, ViewEncapsulation } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { debounceTime, map, Subject, timer } from 'rxjs';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AccordionRotateImageDirective } from '../../../directives/accordion-rotate-image';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { TopService } from '../../../services/top.service';
import { TranslateModule } from '@ngx-translate/core';
 
@Component({
  selector: 'side-filter',
  standalone: true,
  imports: [ CommonModule ,MatCheckboxModule,AccordionModule ,TranslateModule, FormsModule , ReactiveFormsModule ,AccordionRotateImageDirective , RouterModule],
  templateUrl: './side-filter.component.html',
  styleUrl: './side-filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class SideFilterComponent implements OnInit {
  @Output() filterDateEvent = new EventEmitter<any>();
  
  toggleShowOccasion:boolean=true;
  toggleShowCategory:boolean=true;
  public form:FormGroup;
 
  public categories:any=[];
  public occasions:any=[];
  public rates:any=[{id:1,value:'1/5',rate:1},{id:2,value:'2/5',rate:2},{id:3,value:'3/5',rate:3},{id:4,value:'4/5',rate:4},{id:5,value:'5/5',rate:5}]
  public rolecategories:any = [];
  public roleoccasions:any= [];
  public rolerates:any=[]
  public values:any=[];
  public type_field:any='' ;
  public searchInputValue:any;
  public searchSelection:any;
  public tabValue:any ='products';
  public cats=[]
  public occa=[]
  public rate=[]
  public shipment_type:any;
  public tab:any;
  constructor(private public_service:PublicService ,private filter_service:FilterService ,private top_service:TopService ,private formBuilder:FormBuilder , private route:ActivatedRoute ,private router:Router) {
     
    this.rate = this.rates.map((control:any) => this.formBuilder.control(false));
     
    this.form = this.formBuilder.group({ 
      price_from:[null,Validators.required],
      price_to:[null,Validators.required],
      is_promoted:[null,Validators.required],
      shipment_type:['all',Validators.required],
      categories_ids: this.formBuilder.array(this.cats), 
      occasions_ids: this.formBuilder.array(this.occa), 
      ratings:this.formBuilder.array(this.rate),
    })

    this.public_service.getLanguage().subscribe((lang:any)=>{ 
      if(lang) {
         this.Categories().clear();
         this.Occasions().clear();
      }
    })

    this.categoryList();
    this.occasionsList();

    this.top_service.getPublicSearchRefresh().subscribe((res)=>{
      if(res) {
        this.searchInputValue=res;
      }else {
        this.searchInputValue='';
      }
    }) 

    // this.top_service.getTabRefresh().subscribe((res:any)=>{
    //   if(res) {
    //     this.shipment_type=res
    //   }
    //   else {
    //     this.tab = sessionStorage.getItem('tab')
    //     switch(this.tab) {
    //       case '0' : {
    //         this.shipment_type=null
    //         break;
    //       }
    //       case '1' : {
    //         this.shipment_type='ready_made_gifts'
    //         break;
    //       }
    //       case '2' : {
    //         this.shipment_type='various_gifts'
    //         break;
    //       }
    //     }
    //   }
    //  // console.log("shipment_type",this.shipment_type)
    // })

    // this.top_service.getLocalSearchRefresh().subscribe((res)=>{
    //   let storedWeb:any = sessionStorage.getItem('web');
   
    //   if(res) {
    //     this.searchInputValue=res;
    //     if(storedWeb) {
    //       let storedForm=JSON.parse(storedWeb)  
    //       storedForm.search_by_name=this.searchInputValue ;
    //       // storedForm.shipment_type=this.shipment_type
    //       let updatedForm = JSON.stringify(storedForm)
    //       sessionStorage.setItem('web',updatedForm)
         
    //     }
    //   }
    //   else { 
    //     this.searchInputValue=null;
    //     if(storedWeb) {
    //       let storedForm=JSON.parse(storedWeb)  
    //       storedForm.search_by_name=null ;
    //       // storedForm.shipment_type=this.shipment_type
    //       let updatedForm = JSON.stringify(storedForm)
    //       sessionStorage.setItem('web',updatedForm)
    //     }
    //   }
    // }) 

    this.top_service.getTopFilterRefresh().subscribe((res:any)=>{ // refresh sidebar on topbar [cat - occ] change
      switch(res?.title) {
        
        case "category" : {
          this.rolecategories=res?.value;
          this.roleoccasions=[]
          this.form.controls['occasions_ids'].reset();
          break; 
        };

        case "occasion": {
          this.roleoccasions=res?.value;
          this.rolecategories=[]
          this.form.controls['categories_ids'].reset();
          break;
        }
       
        default: {
          this.rolecategories=[]
          this.form.controls['categories_ids'].reset();

          this.rolecategories=[]
          this.form.controls['categories_ids'].reset();
          break;
        }
      }
    })
    
    this.route.queryParams.subscribe((params:any) => {  
     
      this.values=Object.values(params)  
      this.values=[Number(...this.values)]
 
      if(Object.keys(params)[0]!='type'){ 

        switch(Object.keys(params)[0]){ 

          case 'category': {
            this.form.controls['categories_ids'].reset();
            this.form.controls['ratings'].reset();
            this.rolecategories=[];
            this.rolerates=[];
            this.searchSelection =null;
            this.type_field='category';
            
            this.rolecategories=this.values;
            this.form.patchValue({
              price_from:null,
              price_to:null ,
              // is_promoted:null 
            }) 
            break ;
          };
        
          case 'occasion': {
            this.searchSelection =null;
            this.form.controls['occasions_ids'].reset();
            this.form.controls['ratings'].reset();
            this.roleoccasions=[];
            this.rolerates=[];
            this.type_field='occasion';
            this.roleoccasions= this.values;
            this.form.patchValue({
              is_promoted:null ,
              shipment_type:'all'
            })
          
            break ;
          };
        
          case 'web': { 
            let storedWeb:any = sessionStorage.getItem('web');
          
            // switch(this.tab) {
            //   case 0 : {
            //     this.shipment_type=null
            //     break;
            //   }
            //   case 1 : {
            //     this.shipment_type='ready_made_gifts'
            //     break;
            //   }
            //   case 2 : {
            //     this.shipment_type='various_gifts'
            //     break;
            //   }
            // }     

            if(storedWeb) {
              let storedForm=JSON.parse(storedWeb)  
              // this.shipment_type=storedForm.shipment_type ? storedForm.shipment_type : null
              this.type_field ='filter_result';
              this.searchSelection = null; 
              this.filter_service.setRefreshTitle({title:'filter_result', value:this.searchInputValue})
              this.form.patchValue({
                price_from : storedForm?.price_from ,
                price_to : storedForm?.price_to  ,
                is_promoted: storedForm?.is_promoted ,
                shipment_type :storedForm?.shipment_type ,
              })
              this.rolecategories=[];
              this.form.controls['categories_ids'].reset();
              this.roleoccasions=[];
              this.form.controls['occasions_ids'].reset();
              for (const [key, value] of Object.entries(storedForm)) {
                switch( key ) {
                  case 'categories_ids' : {
                    this.rolecategories= value ;
                    
                    break ;
                  }
                  case 'occasions_ids' : {
                    this.roleoccasions = value ;
                   
                    break ;
                  }
                  case 'ratings' : { 
                    this.rolerates = value;
                    break ;
                  }
                  case 'type' : { 
                    this.searchSelection = value;
                    break ;
                  }
                }
              }
            }
            else {  
              this.resetForm()
            }
         
            break ;
          }
        }

        this.patchValues();
      }

      else { 
        this.form.reset();

        switch(Object.values(params)[0]) { 
        
          case 'top_seller' :
          case 'stores' : {
            this.searchSelection ='stores';
            this.type_field = this.searchInputValue ? 'search_results': Object.values(params)[0] ;
             
            this.form.patchValue({
              price_from:null,
              price_to:null
            }) 
          
            break ;
          }; 
        
          case 'best_products' :
          case 'products' : {
            
            this.type_field = this.searchInputValue ? 'search_results': Object.values(params)[0] ;
            this.searchSelection ='products';
            this.tabValue='products'; //here
            this.form.patchValue({
              is_promoted:null,
              shipment_type:'all'
            })
        
            break ;
          };
        
          case 'best_services' :
          case 'services' :  {
            this.type_field = this.searchInputValue  ? 'search_results': Object.values(params)[0] ;
            this.searchSelection ='services'
            this.tabValue='services'; //here
            this.roleoccasions=[];
            this.form.controls['occasions_ids'].reset();

            this.form.patchValue({
              is_promoted:null
            })
            
            break ;
          }
        }
      }
 
    });
    
//     this.filter_service.getRefreshSideFilter().subscribe((res:any)=>{ 
     
//       if(res==null) { 
//         // this.form.reset();
//         // this.rolecategories  = [];
//         // this.roleoccasions = [];
//         // this.rolerates =[]
       
//         // this.form.patchValue({
//         //   is_promoted:null,
//         //   shipment_type:'all'
//         // })
//        }
// })
    this.filter_service.getSideFilterRefresh().subscribe((res:any)=>{
      if(res) {  
         Object.entries(res).forEach(([key, value] :any) => {
        //  console.log(`Key: ${key}, Value:`, value );
          // let arr:any =value
          switch(key) {
            case 'categories_ids' :{
              this.form.controls['categories_ids'].reset();
              this.rolecategories= value.map((res:any)=>{return res.id})
              break ;
            }
            case 'occasions_ids' :{
              this.form.controls['occasions_ids'].reset();
              this.roleoccasions= value.map((res:any)=>{return res.id})
              break ;
            }
            case 'ratings' :{
              this.form.controls['ratings'].reset();
              this.rolerates= value.map((res:any)=>{return res.value})
              break ;
            }
            case 'shipment_type' :{
              if(res.shipment_type.length!=0 && res.shipment_type[0]!='all') {
                this.form.patchValue({
                  shipment_type:res.shipment_type[0]
                })
              }else{
                this.form.patchValue({
                  shipment_type:'all'
                })
              }
           
            }
           
          }
          if(sessionStorage.getItem('web')) {
            let new_web_form = JSON.parse(sessionStorage.getItem('web') || '{}')
            if(Object.keys(new_web_form).length!=0) {
              for (const [key, value] of Object.entries(new_web_form)) {
                switch( key ) {
                  case 'categories_ids' : {
                    new_web_form['categories_ids'] = this.rolecategories  ;
                    break ;
                  }
                  case 'occasions_ids' : {
                    new_web_form['occasions_ids'] = this.roleoccasions  ;
                    break ;
                  }
                  case 'ratings' : { 
                   // console.log(" this.rolerates", this.rolerates)
                    new_web_form['ratings'] = this.rolerates  ;
                    break ;
                  }
                  case 'shipment_type' :{
                    if(res.shipment_type.length!=0 && res.shipment_type[0]!='all') {
                      this.form.patchValue({
                        shipment_type:new_web_form.shipment_type
                      })
                    }else {
                      this.form.patchValue({
                        shipment_type:'all'
                      })
                    }
                  }
                }
              }
            }
            sessionStorage.setItem('web',JSON.stringify(new_web_form))
          }
        });
        this.patchValues(); 
      }
      
    })
  } 
  
  ngOnInit(): void {
    // window.addEventListener('storage', this.handleStorageChange.bind(this));

    this.changeSubject.pipe(debounceTime(1500)).subscribe(value => {
      this.applyForm() 
    })
  }

  // handleStorageChange(event: StorageEvent) {
  //   if (event.key === 'SubSelectedForm') {
  //     this.getFormDate()
  //   }
  // }

  ngAfterViewInit() {
   let SubSelectedForm:any =JSON.parse(sessionStorage.getItem('SubSelectedForm')|| '{}');
    if(SubSelectedForm.length!=0) {
     // console.log("SubSelectedForm",SubSelectedForm)
      this.filterDateEvent.emit(SubSelectedForm)
      // this.filter_service.setRefreshSideFilter(SubSelectedForm) //here
    }
  }
   
  Categories():FormArray {
    return this.form.get('categories_ids') as FormArray;
  }

  Occasions():FormArray {
    return this.form.get('occasions_ids') as FormArray;
  }

  Rates():FormArray {
    return this.form.get('ratings') as FormArray;
  }

  categoryList(){
    this.public_service.homeCategories.subscribe((categories:any)=>{
      this.categories=categories;
      this.categories.map((control:any,i:any) => {
        if (this.rolecategories.indexOf(control.id) !== -1) {
          this.Categories().push(this.formBuilder.control(true)) 
        }
        else {
          this.Categories().push(this.formBuilder.control(false))
        }
      });
    })
  } 
  
  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    this.occasions.map((control:any,i:any) => {
      if (this.roleoccasions.indexOf(control.id) !== -1) {
        this.Occasions().push(this.formBuilder.control(true)) 
      }
      else {
        this.Occasions().push(this.formBuilder.control(false))
      }
    });
    })
  }
  
  patchValues() {
    this.categories.map((perm:any, i:any) => {
      if (this.rolecategories.indexOf(perm.id) !== -1) {
        this.Categories().at(i).patchValue(true)
      }
    })

    this.occasions.map((perm:any, i:any) => {
      if (this.roleoccasions.indexOf(perm.id) !== -1) {
        this.Occasions().at(i).patchValue(true)
      }
    })

    this.rates.map((perm:any, i:any) => {
      if (this.rolerates.indexOf(perm.id) !== -1) {
        // console.log("enter enter enter ")
        this.Rates().at(i).patchValue(true)
      }
    })
   
  }

  private changeSubject = new Subject<boolean>();
  subSelectedForm:any=[]
  sendForm :any= {}
  selectedCategoriesId:any = []//this.rolecategories 
  selectedOccasionsId:any = []//this.roleoccasions 
  selectedRatingsId:any = []// this.rolerates
  applyForm() {
    this.filter_service.setRefreshTitle({title:'filter_result', value:this.searchInputValue})
    this.selectedCategoriesId= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i].id : null).filter((value:any) => value !== null);
    this.selectedOccasionsId= this.form.value.occasions_ids.map((checked:any, i:any) => checked ? this.occasions[i].id : null).filter((value:any) => value !== null);
    this.selectedRatingsId= this.form.value.ratings.map((checked:any, i:any) => checked ? this.rates[i].id: null).filter((value:any) => value !== null);
    this.sendForm = {
      categories_ids: this.selectedCategoriesId, 
      occasions_ids: this.selectedOccasionsId,
      ratings: this.selectedRatingsId,
      shipment_type :this.form.value.shipment_type ,
      is_promoted:this.form.value.is_promoted ,
      price_from : this.form.value.price_from ,
      price_to : this.form.value.price_to ,
      type:null,
      from_web:1,
      search_by_name:this.searchInputValue?this.searchInputValue:null,
      // shipment_type:this.shipment_type || null
    }
 
    for (const [key, value] of Object.entries(this.sendForm)) {
      if(value==null && !Array.isArray(value)) {
       delete this.sendForm[key]
      }
      else if(Array.isArray(value) ) {
        if(value.length==0) {
          delete this.sendForm[key]  
        }
      }
    }
    
    switch(this.type_field) {
      case 'occasion' :  {
        this.sendForm.type=this.tabValue;  //get type from tabs
        // this.form.patchValue({
        //   is_promoted:null
        // })
        break ;
      };
     
      case 'products' :
      case 'services' :
      case 'best_products' :
      case 'best_services' : {
        this.sendForm.type=this.searchSelection ;  //get type from select box
        // this.form.patchValue({
        //   is_promoted:null
        // })
        break ;
      };
       
      case 'category' :  
      case 'stores' :
      case 'top_seller': {
        this.sendForm.type=null
        // this.form.patchValue({
        //   price_from : null,
        //   price_to :  null,
        // })
        break ;
      };

      case 'search_results' :{
        if(this.searchSelection=='products' || this.searchSelection=='services') {
          this.sendForm.type=this.searchSelection   //get type from select box
          // this.form.patchValue({
          //   is_promoted:null
          // })
        }
        else if(this.searchSelection=='stores'){
          this.sendForm.type=null
          this.form.patchValue({
            price_from : null,
            price_to :  null,
          })
        }
        break ;
      };

      case 'filter_result' :{
        //  if(this.sendForm.is_promoted) { //store so no type
        //   this.searchSelection =null;
        //  }
        //  if(!this.sendForm.is_promoted) { // type
      
          this.type_field=='filter_result' 
        //  if(this.sendForm?.search_by_name) { // search type
           this.sendForm.type=this.searchSelection  
           
        //  }
       //   else { // occasion type
         //    this.sendForm.type=this.tabValue  
        //  }
        
        // }
        break ;
      };
    }
    // console.log("searchInputValue searchInputValue",this.searchInputValue)
    if(this.searchInputValue) {
      this.router.navigate(['/filter'], {queryParams: { 'web': (10*Math.random()).toFixed() , 'key':this.searchInputValue } }) 
      this.top_service.setLocalSearchRefresh(this.searchInputValue)
      // this.top_service.setPublicSearchRefresh(null)
    }
    else {
      timer(1500).subscribe((res:any)=>{
       this.router.navigate(['/filter'], {queryParams: { 'web': (10*Math.random()).toFixed() } }) 
      // this.top_service.setPublicSearchRefresh(null)
      })
    }
    // this.router.navigate(['/filter'], {queryParams: { 'web': (10*Math.random()).toFixed() } }) |
  
    sessionStorage.setItem('web',JSON.stringify(this.sendForm))
    // this.viewPortScroller.scrollToPosition([0, 0]);

    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
    
  }
 
  resetForm(){
    this.form.reset();
    this.rolecategories  = [];
    this.roleoccasions = [];
    this.rolerates =[]
   
    this.form.patchValue({
      is_promoted:null,
      shipment_type:'all'
    })
    this.filterDateEvent.emit([])
     
    sessionStorage.removeItem('SubSelectedForm')
    let storedWeb:any = sessionStorage.getItem('web');
    if(storedWeb) {
      let storedForm=JSON.parse(storedWeb)  
     // , 'search':this.searchInputValue   
      if(storedForm?.type) { 
        if(this.searchInputValue) {
          this.router.navigate(['/filter'], {queryParams: { type : storedForm?.type , 'search':this.searchInputValue} }) 
        }
        else {
          this.router.navigate(['/filter'], {queryParams: { type : storedForm?.type}}) 
        }
       
        sessionStorage.removeItem('web');
      }
      else { 
        if(this.searchInputValue) { 
          this.router.navigate(['/filter'], {queryParams: { type:'stores' , 'search':this.searchInputValue} }) 
        }
        else {
          this.router.navigate(['/filter'], {queryParams: { type:'stores' } }) 
        }
        
        sessionStorage.removeItem('web');
      }
    }
   
 
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
  }
 
  changeFilter() {
    this.changeSubject.next(true); 
    this.getFormDate()
    // timer(1500).subscribe((res:any)=>{
    //   console.log("ROLE", this.rolecategories , this.roleoccasions ,this.rolerates)
    //   console.log("Selected", this.selectedCategoriesId , this.selectedOccasionsId ,this.selectedRatingsId)
    // })
  }

  getFormDate(){   
    const selectedCategoriesObj= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i] : null).filter((value:any) => value !== null);
    const selectedOccasionsObj= this.form.value.occasions_ids.map((checked:any, i:any) => checked ? this.occasions[i] : null).filter((value:any) => value !== null);
    const selectedRatingsObj= this.form.value.ratings.map((checked:any, i:any) => checked ? this.rates[i] : null).filter((value:any) => value !== null); 
    this.filterDateEvent.emit({categories_ids:selectedCategoriesObj,occasions_ids:selectedOccasionsObj,ratings:selectedRatingsObj,shipment_type:[this.form.value.shipment_type]})
    sessionStorage.setItem('SubSelectedForm',JSON.stringify({categories_ids:selectedCategoriesObj,occasions_ids:selectedOccasionsObj,ratings:selectedRatingsObj,shipment_type:this.form.value.shipment_type})||'{}')
    this.filter_service.setRefreshSideFilter({categories_ids:selectedCategoriesObj,occasions_ids:selectedOccasionsObj,ratings:selectedRatingsObj,shipment_type:[this.form.value.shipment_type]})
  }
  
} 