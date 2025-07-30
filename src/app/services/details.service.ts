import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DetailsService {
 
   //close side filter and send data to parent
    private sideFilterResultRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getRefreshSideCategoriesFilter(): Observable<any> { return this.sideFilterResultRefresh.asObservable()}  //recieve
    public setRefreshSideCategoriesFilter(value: any):void { this.sideFilterResultRefresh.next(value)} //send
   
    public service_card_type = signal({type:'',price:0});
    public service_in_out = signal({type:'',price:0});
       
  constructor(private http:HttpClient) { }


  setServiceType(signal_type:any) {
    this.service_card_type.set(signal_type); 
  }

  setServiceLocation(signal_location:any) {
    this.service_in_out.set(signal_location); 
  }

  productDetails(product_id:any){
    return this.http.get(`${environment.endpoint}/product/show?product_id=${product_id}`)
  }
   
  productReviews(product_id:any){
   return this.http.get(`${environment.endpoint}/product/reviews?product_id=${product_id}`)
  }

  serviceDetails(service_id:any){
    return this.http.get(`${environment.endpoint}/service/show?service_id=${service_id}`)
  }
  
  serviceReviews(service_id:any){
    return this.http.get(`${environment.endpoint}/service/reviews?service_id=${service_id}`)
  }

  sellerDetails(type:any,seller_id:any){
    return this.http.get(`${environment.endpoint}/provider/details?provider_id=${seller_id}&type=${type}`)
  }

}
