import { CommonModule } from '@angular/common';
import { Component, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import EventEmitter from 'events';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NgxSpinnerService } from 'ngx-spinner';
import { PublicService } from '../../services/public.service';
import { timer } from 'rxjs';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-countries',
  standalone: true, 
  imports: [CommonModule ,ReactiveFormsModule , FormsModule , TranslateModule ,NgSelectModule],
  templateUrl: './countries.component.html',
  styleUrl: './countries.component.scss'
})
export class CountriesComponent implements OnInit {
  cities:any =[];
  countries:any =[];
  form!:FormGroup;
  bsModalRef!:BsModalRef;
  @Output() selectCountryEvent = new EventEmitter<any>()
  constructor(private public_service:PublicService , private cart_service:CartService, private formBuilder:FormBuilder , private spinner:NgxSpinnerService , public modalService:BsModalService) {
    this.form =this.formBuilder.group({
      country_id:['',Validators.required],
      city_id:['',Validators.required]
    })
    this.countryList();
  }
 
  ngOnInit(): void {
    
  //  this.bsModalRef.onHidden?.subscribe(() => { 
  //   const city_name= this.cities.find((city:any,index:any)=>{
  //     if(this.form.value.city_id == this.cities[index]?.id) {
  //       return city  ;
  //     }
  //   })?.name

  //   const countries_flag= this.countries.find((country:any,index:any)=>{
  //     if(this.form.value.city_id == this.countries[index]?.id) {
  //       return country  ;
  //     }
  //   })?.flag

  //   this.selectCountryEvent.emit({name:city_name , flag:countries_flag})
  // //     console.log("selectCountry",{name:city_name , flag:countries_flag})
  //  })
  }

  // ngAfterViewInit() {
  //    this.selectCountryEvent.emit(true)
  // }

  // ngOnDestroy(){
  //   this.submit();
  // }

  countryList() {
    this.public_service.allCountries().subscribe((res:any)=>{
      this.countries=res['data']
      //console.log("countries",this.countries)
      this.cityList(this.countries[0]?.id)
      this.form.patchValue({
        country_id:this.countries[0]?.id ,
      })
    })
  }

  cityList(country_id:any) {
   let country_selected_id:any;
   this.spinner.show();
   const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
   if(Object.keys(selected_countries).length!=0) { 
     country_selected_id=selected_countries?.country_id
      this.public_service.getCityByCountryId(country_selected_id).subscribe((res:any)=>{
      this.spinner.hide();
      this.cities=res['data'];
      this.form.patchValue({
        city_id:selected_countries?.city_id
      })
    },()=>{
      this.spinner.hide();
    })
   }
   else {
    country_selected_id =country_id;
     this.public_service.getCityByCountryId(country_selected_id).subscribe((res:any)=>{
      this.spinner.hide();
      this.cities=res['data'];
     // console.log("cities",this.cities)
      this.form.patchValue({
        city_id:this.cities[0]?.id
      })
    },()=>{
      this.spinner.hide();
    })
   }
   
  }
 
  modalRef!:BsModalRef
  changeCountry(event:any) {
    this.form.patchValue({
      country_id:event,
    })
    localStorage.removeItem('checkout_hard_form')
    localStorage.removeItem('checkout_soft_form')
    sessionStorage.removeItem("soft_list_names")
    sessionStorage.removeItem("soft_list_ids")
    sessionStorage.removeItem("soft_list_prices")
    this.cityList(event)
  //   const cart_city_id=localStorage.getItem('cart_city_id')
  //   const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
  //   if(Object.keys(selected_countries).length!=0) {
  //      if(cart_city_id && (cart_city_id != selected_countries?.city_id)) {
  //        this.modalRef = this.modalService.show(ResetCartComponent, {class:'modal-md modal-dialog-centered'})
  //   } 
  // }
  

  }

  changeCity(event:any) {
    this.form.patchValue({
      city_id:event,
    })
  }
 
  Submit(){
      const city = this.cities.find((city:any,index:any)=>{
      if(this.form.value.city_id == this.cities[index]?.id) {
        return city  ;
      }
    }) 

    const countries= this.countries.find((country:any,index:any)=>{
      if(this.form.value.country_id == this.countries[index]?.id) {
        return country  ;
      }
    })

  const session_id =localStorage.getItem('session_id') || null ;
  this.cart_service.cartShow(session_id,this.form.value.city_id).subscribe((res:any)=>{
   // console.log("res",res)
    if(res) {
     // console.log("cart_items",res,res?.data?.ccart_items_count)
      this.public_service.setCartNotificationRefresh(res?.data?.cart_items_count)
    }
  })
   localStorage.setItem('selected_countries',JSON.stringify({name:city?.name ,lat:city?.lat , lng:city?.lng,flag:countries?.flag , city_id:city?.id , country_id:countries.id}))
   this.public_service.setCountriesRefresh({name:city?.name ,lat:city?.lat , lng:city?.lng, flag:countries?.flag, city_id:city?.id ,country_id:countries.id})
    timer(500).subscribe(()=>{
      this.modalService.hide()
    })
    
    
   
  }
}
