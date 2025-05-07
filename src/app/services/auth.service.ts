import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  public currentUserSubject!: BehaviorSubject<any>;
  public currentUser!: Observable<any>;
  constructor(private http:HttpClient) { 
    // if (typeof localStorage !== 'undefined') { 
      // const localStorage:any = document.defaultView?.localStorage;
      this.currentUserSubject = new BehaviorSubject<any>(JSON.parse(localStorage.getItem('current_admin') || '{}'));
      this.currentUser = this.currentUserSubject.asObservable();
    // }
  }

  login(form:any){
    const formData:any = new FormData() 
    for (const [key, value] of Object.entries(form)) {
      if(value!=null ) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/client/login`,formData).pipe(map((user: any) => {
    if ((user && user.data?.access_token )) {
        localStorage.setItem(`${environment.currentUserKey}`, JSON.stringify(user.data));
        this.currentUserSubject.next(user.data);
      }  
      return user;
    }));
  }

  signup(form:any){
    const formData:any = new FormData() 
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/client/register`,formData).pipe(map((user: any) => {
      if ((user && user.data?.access_token )) {
          localStorage.setItem(`${environment.currentUserKey}`, JSON.stringify(user.data));
          this.currentUserSubject.next(user.data);
        } 
        return user;
      }));
  }
  
  sendOtp(form:any){
    const formData:any = new FormData() 
    formData.append('country_code',form.country_code)   
    formData.append('email_or_phone',form.phone)   
    formData.append('account_type',form.account_type)   
    return this.http.post(`${environment.endpoint}/code/send`,formData)
  }
 
  confirmOtp(form:any){
    const formData:any = new FormData() 
    formData.append('country_code',form.country_code)   
    formData.append('email_or_phone',form.phone)  
    formData.append('confirm_code',form.confirm_code)    
    formData.append('account_type',form.account_type)   
    return this.http.post(`${environment.endpoint}/code/confirm`,formData)
  }

  logout() {
    localStorage.removeItem(`${environment.currentUserKey}`);
    this.currentUserSubject.next(null);
    // this.router.navigate(['/'])
  }

}
 