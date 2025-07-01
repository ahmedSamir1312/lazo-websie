import { Component,  HostListener,OnInit, ViewEncapsulation } from '@angular/core';
import { SideFilterComponent } from '../side-filter/side-filter.component';
import { FilterService } from '../../../services/filter.service';
import { CommonModule, ViewportScroller } from '@angular/common';
import { ProductComponent } from '../../../shared/product/product.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { TopService } from '../../../services/top.service';
// import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { timer } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { EmptyProductComponent } from '../../../shared/empty-product/empty-product.component';
 // import { InfiniteScrollModule } from 'ngx-infinite-scroll';
 import Aos from 'aos';
import { TranslateModule } from '@ngx-translate/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { NgxSpinnerService } from 'ngx-spinner';
import { PublicService } from '../../../services/public.service';
import { PaginationModule } from 'ngx-bootstrap/pagination';
// import { NgxSpinnerService } from '@hardpool/ngx-spinner/src/app/ngx-spinner/ngx-spinner/ngx-spinner.service';
 

@Component({
  selector: 'app-filter-page',
  standalone: true, 
  imports: [CommonModule ,  RouterModule ,FormsModule ,TranslateModule,SideFilterComponent ,ProductComponent ,PaginationModule  ,EmptyProductComponent,MatTabsModule , ToastrModule],   //InfiniteScrollModule
  templateUrl: './filter-page.component.html',
  styleUrl: './filter-page.component.scss',
  encapsulation: ViewEncapsulation.None
})

export class FilterPageComponent  implements OnInit {
  // @Output() filterEvent = new EventEmitter<boolean>();
  statusLabel:any;
  statusIndex:any =0;
  matTabGroup!: any;
  // @ViewChild('paginator') paginator!:MatPaginator;
  // @Input() pageIndex:number =1;
  pageIndex:number =1;
  public total:any=0;
  public address:any='';
  public sub_address:any='';
  public address_result:any ;
  public showItems:boolean=false ;
  public filter_result:any=[];
  public tabValue:any='products';
  public values:any=[];
  public searchInputValue:any;
  public scroll_form:any={}
  public showList!:boolean ;
  public filterType:any='';
  public showLocalSearch:boolean=false ;
  managePagination:boolean=true;
  refreshSideBarTitle:boolean=false
  occasionTobBarTitle:boolean=false
  occaion_value:any;
  category_value:any;
  public shipment_type:any;
  toggle:boolean=false;
  mob_toggle_filter:boolean=false ;
  hide_clear_btn:boolean = false; 
  refreshing = false;
  // private changeSubject = new Subject<any>();
  constructor(private observer: BreakpointObserver  , private public_service: PublicService ,private filter_service:FilterService ,private spinner:NgxSpinnerService ,private top_service:TopService , private router:Router ,private route:ActivatedRoute , private toastr: ToastrService ,private viewPortScroller:ViewportScroller){ //, private toastr: ToastrService
    this.observer.observe([ Breakpoints.XSmall, Breakpoints.Small , Breakpoints.Medium  , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge ] ).subscribe((screenSizes: any) => { // ['(max-width:800px)']
      if (screenSizes.matches) {
        this.viewPortScroller.scrollToPosition([0, 0]);
        if (screenSizes.breakpoints[Breakpoints.Small] || screenSizes.breakpoints[Breakpoints.XSmall]) { // mobile and tablet
          this.mob_toggle_filter=true;
        }
        else if (screenSizes.breakpoints[Breakpoints.Medium] || screenSizes.breakpoints[Breakpoints.Large] || screenSizes.breakpoints[Breakpoints.XLarge]  ) { 
          //this.eventEmitterService.emitEvent(false);
         this.filter_service.setRefreshSideFilter(false)
         this.mob_toggle_filter=false
        }
      }  
    });
    // sessionStorage.setItem('tab','0')
    this.filter_service.getRefreshTitle().subscribe((data:any)=>{
      this.address_result=data?.title ;
      if(this.address_result=='top_seller' || this.address_result=='best_products'|| this.address_result=='best_services' || this.address_result=='stores' || this.address_result=='products' ||  this.address_result=='services') { //|| this.address_result=='search_results' || this.address_result=='filter_result'
        let new_title=this.address_result.split('_')
        this.address =new_title[0]+' '+(new_title[1] ? new_title[1] : '')
        this.sub_address='';
      }
      else if (this.address_result=='search_results' || this.address_result=='filter_result') {
        let new_title=this.address_result.split('_')
        this.address =new_title[0]+' '+(new_title[1] ? new_title[1] : '')
        if(data?.value) {
          this.sub_address=data?.value ;
        }else {
          this.sub_address='';
        }
      }
      else {
        this.address=this.address_result;
        this.sub_address=data?.value ;
      }
     
    })
   
    /////////////start tabs////////////////
    // if(sessionStorage.getItem('tab')) {
    //   this.matTabGroup=sessionStorage.getItem('tab')?.toString()
    //   switch(this.matTabGroup){
    //     case '0' : {
    //       this.shipment_type=null ;
    //       break ;
    //     }
    //     case '1' : {
    //       this.shipment_type='ready_made_gifts' ;
    //       break ;
    //     }
    //     case '2' : {
    //       this.shipment_type='various_gifts' ;
    //       break ;
    //     }
    //   }
    // }
    // else {
    //   this.matTabGroup=0
    //   sessionStorage.setItem('tab','0')
    //   this.shipment_type=null
    // }
    /////////////end tabs/////////////////

    // this.filter_service.getTabRefresh().subscribe((res:any)=>{  // from main filter change tab in occasion case
    //   if(res) {
    //     this.tabValue=res
    //   }
    //  else {
    //   if(sessionStorage.getItem("tab") !=null) {
    //     switch (sessionStorage.getItem("tab")) {
    //       case '0' : {
    //         this.tabValue='products';
    //         break ;
    //       } ;
    //       case '1' : {
    //         this.tabValue='services';
    //         break ;
    //       } ;
    //     }
    //   }
    //   else {
    //     this.tabValue='products'
    //   }
    //  }  
    // });
  
    this.top_service.getPublicSearchRefresh().subscribe((res)=>{
    //console.log("getPublicSearchRefresh",res)
      if(res) {
        this.searchInputValue=res;
      }
      else {
        this.searchInputValue=null
      }
    })  
   
    // this.top_service.getLocalSearchRefresh().subscribe((res:any)=>{
    //   if(res) {
    //     this.searchInputValue=res;
    //   }
    //   else {
    //     this.searchInputValue=null
    //   }
    // })

    this.route.queryParams.subscribe((params:any) => {  
      this.managePagination =true ;
      // timer(400).subscribe(()=>{
      //   if(this.paginator) {
      //     this.paginator.firstPage();
      //   }
      // })
     
      if(Object.keys(params).length==0) { //in case of no query params 
        // this.filter_service.setRefreshTitle({title:'products',value:null})
        // this.scroll_form={type:'products',from_web:1 }
        // this.filterProductService(this.scroll_form)
        this.router.navigate((['/']))
      }
      else {
        this.values=Object.values(params)  
        this.values=[Number(...this.values)]
    
        if( Object.keys(params)[1] == 'search' && Object.values(params)[1]) {  // to get search input from params in case of reload
          this.searchInputValue=Object.values(params)[1]
          this.top_service.setPublicSearchRefresh(this.searchInputValue)

          this.filter_service.setRefreshTitle({title:'search_results' ,value:this.searchInputValue})

        }

        if( Object.keys(params)[1] == 'key' && Object.values(params)[1]) {  // to get search input from params in case of reload
          this.searchInputValue=Object.values(params)[1]
          // this.top_service.setLocalSearchRefresh(this.searchInputValue)
          this.filter_service.setRefreshTitle({title:'filter_result' ,value:this.searchInputValue})
        }

      
        if(Object.keys(params)[0]!='type') { 

          switch(Object.keys(params)[0]) { 

            case 'category': {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.showLocalSearch=false;
              this.category_value =this.values ;
              this.scroll_form = {categories_ids:this.category_value ,from_web:1 ,search_by_name:null} //(this.searchInputValue?this.searchInputValue:null)
              this.filterSellers(this.scroll_form)
              break ;
            };
          
            case 'occasion': {
              this.occasionTobBarTitle=true;
              this.refreshSideBarTitle=false;
              this.showLocalSearch=false;
              this.occaion_value=this.values
              this.scroll_form={occasions_ids:this.occaion_value ,  shipment_type: this.shipment_type,type:this.tabValue,from_web:1 , search_by_name: null} //(this.searchInputValue?this.searchInputValue:null)
              
              this.filterProductService(this.scroll_form)
              break ;
            };
            // ,shipment_type:this.shipment_type
            case 'web': { 
              this.showLocalSearch=true;
              this.refreshSideBarTitle=true;
              this.occasionTobBarTitle=false;
              this.filter_service.setRefreshTitle({title:'filter_result', value:this.searchInputValue})
              let storedForm:any = JSON.parse(sessionStorage.getItem('web')||'{}');
              // let storedForm:any=JSON.parse(storedWeb)  
              
              if( Object.keys(storedForm).length !=0)  { 
                //console.log("storedForm",storedForm)
                // let storedForm:any=JSON.parse(storedWeb)  
                if( storedForm.type) { 
                  this.scroll_form= storedForm
                  if(storedForm.type!='products') {
                    this.scroll_form.shipment_type=null
                  } 
                  // this.tabValue='products';  
                  this.category_value = this.scroll_form.categories_ids || null ;
                  this.occaion_value = this.scroll_form.occasions_ids || null ; 
               
                  this.filterProductService(this.scroll_form)
                }
                else {
                  this.scroll_form=storedForm
                  // this.tabValue='services';  
                  this.filterSellers(storedForm) 
                }
              }
              break ;
            }
          }
        }

        else { 
          this.showLocalSearch=false;

          if(!this.searchInputValue) {
            this.filter_service.setRefreshTitle({title:Object.values(params)[0],value:null})
          }
          
          switch(Object.values(params)[0]) { 
          
            case 'top_seller' :
            case 'stores' : {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.scroll_form = {from_web:1 , search_by_name: this.searchInputValue? this.searchInputValue:null}
              this.filterSellers(this.scroll_form)
              break ;
            }; 
          
            case 'best_products' :
            case 'products' : {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.tabValue='products';
              this.scroll_form ={type:'products',from_web:1 ,shipment_type:this.shipment_type ,search_by_name: this.searchInputValue? this.searchInputValue:null}
              this.filterProductService(this.scroll_form)
              break ;
            };
          
            case 'best_services' :
            case 'services' :  {
              this.occasionTobBarTitle=false;
              this.refreshSideBarTitle=false;
              this.tabValue='services';
              this.scroll_form = {type:'services',from_web:1  ,search_by_name: this.searchInputValue? this.searchInputValue:null}
              this.filterProductService(this.scroll_form)
              break ;
            }
          }
        }
      }
   
      let SubSelectedForm:any =JSON.parse(sessionStorage.getItem('SubSelectedForm')|| '{}');
      if(SubSelectedForm.length!=0) { 
        this.filter_result=[]
        this.showSubFilter(SubSelectedForm)
      }
 
    });
 
  } 
  
  @HostListener('window:popstate', ['$event'])
  onPopState(event: Event) {
   timer(50).subscribe(()=>{
      this.router.navigate(['/'], { replaceUrl: true }); 
    })
   
  }
  
  ngOnInit(): void {
    Aos.init();  
  } 
 
  filterSellers(form:any) {
    this.managePagination =false ;
    this.filterType='seller'
    this.showList=true;
    this.spinner.show()
    this.filter_service.filterTopSeller(form).subscribe((res:any)=>{
    this.showList=false;
    this.spinner.hide()
   // this.toastr.success( res?.message , 'sucess', { timeOut: 2000,positionClass: 'toast-bottom-right'});
    if(res?.status) { 
      if(res.data.providers) {
        this.filter_result=res?.data?.providers['data'] 
        this.total=res?.data?.providers?.total
        if(!this.refreshSideBarTitle) {
          this.filter_service.setRefreshTitle({title:'category', value:res?.data?.category_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
        }else {
          this.filter_service.setRefreshTitle({title:'filter_result', value:this.searchInputValue})
        }
      
      }
      else {
        this.total=res?.data?.total
        this.filter_result=res?.data['data']
      }
    }

    // else {
    //   this.toastr.error( res?.message , 'error', { timeOut: 2000,positionClass: 'toast-bottom-right'});
    // }

   },(err:any)=>{
    this.spinner.hide()
    this.showList=false;
    this.toastr.error(err.error.errors[0] , 'Error', { timeOut: 2000,positionClass: 'toast-bottom-right'});
   }) 
  }

  filterProductService(form:any) {
    this.managePagination =false ;
    this.filterType=this.address_result
    this.showList=true;
    if(form.shipment_type == 'all') {
     delete form['shipment_type'] 
    }  
    this.spinner.show()
    this.filter_service.filterTopProductService(form).subscribe((res:any)=>{
    this.spinner.hide()
    this.showList=false;
      if(res?.status) { 
      // this.toastr.success( res?.message , 'Sucess', { timeOut: 2000,positionClass: 'toast-bottom-right'});
        switch(form?.type) {
          case 'products': {
            this.total=res?.data?.products?.total
            this.filter_result=res?.data?.products['data'] ;
            break ;
          };
          case 'services': {
            this.total=res?.data?.services?.total
            this.filter_result=res?.data?.services['data'] ;
            break ;
          }
        }

        if(!this.refreshSideBarTitle && this.occasionTobBarTitle) {
          this.filter_service.setRefreshTitle({title:'occasion',value:res?.data?.occasion_name}) // to show title after refresh  , this is not good way to get title backend should make separate api get name by id 
        }

        else if (this.refreshSideBarTitle && !this.occasionTobBarTitle) {
          this.filter_service.setRefreshTitle({title:'filter_result', value:this.searchInputValue})
        }
      } 

      // else {
      //   this.toastr.error( res?.message , 'error', { timeOut: 2000,positionClass: 'toast-bottom-right'});
      // }
      
    },
    (err:any)=>{
      this.showList=false;
      this.spinner.hide()
      this.toastr.error(err?.error?.errors[0] , 'Error', { timeOut: 2000,positionClass: 'toast-bottom-right'}); 
    })
    
  }
  
  // onPaginateChange(event:any){
  //   this.pageIndex=event.pageIndex+1
  //   this.scroll_form.page=this.pageIndex ;
   
  //   if(this.scroll_form?.type &&  this.managePagination==false ) { //    if(this.filterType=='product' &&  this.managePagination==false ) {
  //     this.filterProductService(this.scroll_form)
  //   }
  //   else if(!this.scroll_form?.type &&  this.managePagination==false ) {
  //     this.filterSellers(this.scroll_form)
  //   }
  // }  

  onPaginateChange(event:any){
   this.viewPortScroller.scrollToPosition([0, 0]);
   this.pageIndex=event.page 
   this.scroll_form.page=this.pageIndex ;
   console.log(this.pageIndex)
   if(this.scroll_form?.type &&  this.managePagination==false ) { //if(this.filterType=='product' &&  this.managePagination==false ) {
     this.filterProductService(this.scroll_form)
   }
   else if(!this.scroll_form?.type &&  this.managePagination==false ) {
     this.filterSellers(this.scroll_form)
   }
 }  
 
  localSearchValue(value:any) {
    if(value) {
      // this.top_service.setLocalSearchRefresh(value)
      this.router.navigate(['/filter'], {queryParams: { 'web': (10*Math.random()).toFixed() , 'key':value} }) 
    }else {
      // this.top_service.setLocalSearchRefresh(null)
      this.router.navigate(['/filter'], {queryParams: { 'web': (10*Math.random()).toFixed() } }) 
    }
    
  }
 
  filterMenuToggle(event:any){
    this.toggle=true
    // this.eventEmitterService.emitEvent(true);
    this.filter_service.setRefreshSideFilter(true)
  }

  public selected_values:any =[]
  public send_object:any = {}
  showSubFilter(event:any) {
    this.send_object = event
 
    this.selected_values = Object.values(event).flat();
   
    if( this.selected_values.length!=0&& this.selected_values[0]!='all'&& this.selected_values[0]!=null) {
      this.hide_clear_btn = true ;
    
    }
   // console.log("selected_values ",this.selected_values ,this.mob_toggle_filter)
    if(this.selected_values.length==0 && this.mob_toggle_filter==true) { //here
      this.resetForm();
    }
  }
  
  removeItems(item:any) {
    let form:any =JSON.parse(sessionStorage.getItem('web')||'{}')
    const updatedData = Object.fromEntries(Object.entries(this.send_object).map(([key, values]) => [
          key,
          Array.isArray(values) ? values.filter(value => value !== item) : values
        ])
        // .filter(([_, values]) => !(Array.isArray(values) && values.length === 0))
    );
    this.send_object = updatedData
    this.selected_values = Object.values(this.send_object).flat();
    
    if(this.selected_values.length==0 || this.selected_values[0]=='all') { // || this.selected_values[0]=='all' || this.selected_values[0]==null
      this.hide_clear_btn = false 
    }

    if(item=='various_gifts' || item=='ready_made_gifts') {
      this.send_object.shipment_type = 'all' 
      form.shipment_type='all'
     }
     
    sessionStorage.setItem('SubSelectedForm', JSON.stringify(this.send_object))
      // this.send_object['shipment_type'] ="all";
      this.filter_service.setSideFilterRefresh(this.send_object)
      form.categories_ids=this.send_object?.categories_ids?.map((item:any) => item.id);
      form.occasions_ids=this.send_object?.occasions_ids?.map((item:any) => item.id);
      form.ratings=this.send_object?.ratings?.map((item:any) => item.value);
      form.shipment_type=this.send_object?.shipment_type;//[0]; 
      sessionStorage.setItem('web',JSON.stringify(form))
    if(Object.keys(form).length!=0) {
      if(Object.keys(form).length!=0) {
        
      if(form.type!=null){
        this.filterProductService(form)
      }
      else {
        this.filterSellers(form)
      }
      }
      
    }
 
  }

  resetForm() {
    this.hide_clear_btn = false 
    this.selected_values =[]
    sessionStorage.removeItem('SubSelectedForm')
    let storedWeb:any = sessionStorage.getItem('web');
    if(storedWeb) {  // incase of using sidebar 
      let storedForm=JSON.parse(storedWeb)  
       if(storedForm?.type) { 
        // if(this.searchInputValue) {
        //   this.router.navigate(['/filter'], {queryParams: { type : storedForm?.type , 'search':this.searchInputValue} }) 
        // }
        // else {
          this.router.navigate(['/filter'], {queryParams: { type : storedForm?.type}}) 
        // }
        sessionStorage.removeItem('web');
      }
      else { 
        // if(this.searchInputValue) { 
        //   this.router.navigate(['/filter'], {queryParams: { type:'stores' , 'search':this.searchInputValue} }) 
        // }
        // else {
          this.router.navigate(['/filter'], {queryParams: { type:'stores' } }) 
        // }
        sessionStorage.removeItem('web');
      }
    }
    else { // incase of don't using sidebar (filter with category , occasions , products , services , stores )
     // console.log("address_result" ,this.address_result)
      switch(this.address_result){
        case 'category': { 
          this.router.navigate(['/filter'], {queryParams: { 'type':'stores'}}); 
         break;
        } 
        case 'occasion':{ 
          this.router.navigate(['/filter'], {queryParams: { 'type':'products'}}); 
         break;
        }  
    
      } 
    
    }
 
    this.top_service.setPublicSearchRefresh(null) 
    window.scrollTo({
      top:  0,
      behavior: 'smooth',
    }) ;
 
  }

  ngOnDestroy() { 
    this.hide_clear_btn = false 
    this.selected_values =[]
    sessionStorage.removeItem('SubSelectedForm')
    // sessionStorage.removeItem('web')
    // sessionStorage.removeItem('SubSelectedForm')
    this.top_service.setPublicSearchRefresh(null) 
    //this.filter_service.setRefreshSideFilter(null)
    this.filter_service.setSideFilterRefresh(null)  
  }
}   