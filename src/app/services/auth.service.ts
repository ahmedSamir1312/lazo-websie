import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) { }

  login(form:any){
    const formData:any = new FormData() 
    for (const [key, value] of Object.entries(form)) {
      if(value!=null ) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/client/login`,formData)
  }

  signup(form:any){
    const formData:any = new FormData() 
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/client/register`,formData)
  }
 

  sendOtp(form:any){
    const formData:any = new FormData() 
    formData.append('email_or_phone',form.phone)   
    formData.append('account_type',form.account_type)   
    return this.http.post(`${environment.endpoint}/code/send`,formData)
  }


  confirmOtp(form:any){
    const formData:any = new FormData() 
    formData.append('email_or_phone',form.phone)  
    formData.append('confirm_code',form.confirm_code)    
    formData.append('account_type',form.account_type)   
    return this.http.post(`${environment.endpoint}/code/send`,formData)
  }

}
