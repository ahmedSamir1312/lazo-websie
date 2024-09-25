import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  
  private discountRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshDiscount(): Observable<any> { return this.discountRefresh.asObservable()}  //recieve
  public setRefreshDiscount(value: any):void { this.discountRefresh.next(value)} //send


  constructor(private http:HttpClient) {}

  promoCode(code:any) {
    return this.http.get(`${environment.endpoint}/promocode/show?code=${code}`)
  }
}
