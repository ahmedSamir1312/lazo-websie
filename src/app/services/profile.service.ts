import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor(private http:HttpClient) {}

  profile() {
    return this.http.get(`${environment.endpoint}/client/profile/show`)
  }

  deleteUserAccount() {
    return this.http.get(`${environment.endpoint}/client/account-delete`)
  }

  editProfile(form:any) {
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null ) {
        formData.append(key,`${value}`)
      }
   }
    return this.http.post(`${environment.endpoint}/client/profile/update`,formData)  
  }

  ////////////////////////Addresses//////////////////////
   showAddresses():any{
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
    if(Object.keys(selected_countries).length!=0 && selected_countries?.city_id) { 
      return this.http.get(`${environment.endpoint}/client/addresses?city_id=${selected_countries?.city_id}`)
    }
    else {
      return this.http.get(`${environment.endpoint}/client/addresses}`)
    }
  }

  addAddress(form:any) {
     const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null ) {
        formData.append(key,`${value}`)
      }
   }
    return this.http.post(`${environment.endpoint}/client/address/create`,formData)  
  }

   editAddress(form:any) {
     const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null ) {
        formData.append(key,`${value}`)
      }
   }
    return this.http.post(`${environment.endpoint}/client/address/update`,formData)  
  }
 
   removeAddresses(address_id:any){
    return this.http.delete(`${environment.endpoint}/client/address/delete?address_id=${address_id}`)
  }

}
