import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);
 
@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  
  private discountRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshDiscount(): Observable<any> { return this.discountRefresh.asObservable()}  //recieve
  public setRefreshDiscount(value: any):void { this.discountRefresh.next(value)} //send

  private stepRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshOrderStep(): Observable<any> { return this.stepRefresh.asObservable()}  //recieve
  public setRefreshOrderStep(value: any):void { this.stepRefresh.next(value)} //send

  private deleteRefresh:BehaviorSubject<any> = new BehaviorSubject<any>(null);
  public getdeleteRefresh(): Observable<any> { return this.deleteRefresh.asObservable()}  //recieve
  public setdeleteRefresh(value: any):void { this.deleteRefresh.next(value)} //send
  constructor(private http:HttpClient) {}

  promoCode(code:any) {
    return this.http.get(`${environment.endpoint}/promocode/show?code=${code}`)
  }
  
  makeOrder(form: any) {
    const formData: FormData = new FormData();
  
    for (const [key, rawValue] of Object.entries(form)) {
      const value: any = rawValue;
  
      if (value != null && value !='' && key !== 'delivery_date') {
        formData.append(key, `${value}`);
      }
  
      if (value != null && key === 'delivery_date') {
        let formattedDate = `${value}`;  
   
        if (
          typeof value === 'string' ||
          typeof value === 'number' ||
          Object.prototype.toString.call(value) === '[object Date]'
        ) {
          const date = dayjs(value);
          if (date.isValid()) {
            formattedDate = date.format('DD MMM YYYY');
          }
        }
  
        formData.append(key, formattedDate);
      }
    }
  
    return this.http.post(`${environment.endpoint}/client/order/create`, formData);
  }
 
  instantOrder(form: any) {
    const formData: FormData = new FormData();
  
    for (const [key, rawValue] of Object.entries(form)) {
      const value: any = rawValue;
  
      if (value != null && key !== 'delivery_date') {
        formData.append(key, `${value}`);
      }
  
      if (value != null && key === 'delivery_date') {
        let formattedDate = `${value}`;  
        
        if (
          typeof value === 'string' ||
          typeof value === 'number' ||
          Object.prototype.toString.call(value) === '[object Date]'
        ) {
          const date = dayjs(value);
          if (date.isValid()) {
            formattedDate = date.format('DD MMM YYYY');
          }
        }
  
        formData.append(key, formattedDate);
      }
    }
  
    return this.http.post(`${environment.endpoint}/client/instant-order/create`, formData);
  }
 
  ordersList(status:any,page:any){
    return this.http.get(`${environment.endpoint}/client/orders?page=${page}&status=${status}`) 
  }

  orderDetails(order_id:any){
    return this.http.get(`${environment.endpoint}/client/order/show?order_id=${order_id}`)
  }

  manageOrder(form:any){
    const formData:any = new FormData();
    formData.append('order_id',form?.order_id)
    formData.append('status_id',form?.status_id)
   return this.http.post(`${environment.endpoint}/client/order/manage`,formData)
  }

  ratingOrder(form:any) {
    const formData:any = new FormData();
    for(let i=0 ; i<form.length ; i++){
      formData.append('order_items_ids'+'['+i+']' ,form[i].order_items_ids)
      formData.append('ratings'+'['+i+']' ,form[i].ratings)
      formData.append('comments'+'['+i+']' ,form[i].comments)
    }
    return this.http.post(`${environment.endpoint}/client/order/rating`,formData)
  }

  confirmPayment(checkoutId:any) {
   return this.http.get(`${environment.endpoint}/payment/verify?checkoutId=${checkoutId}`)
  }
}

 
