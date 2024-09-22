import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DetailsService {
 
  constructor(private http:HttpClient) { }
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
