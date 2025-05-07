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

  
}
