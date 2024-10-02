import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  constructor(private http:HttpClient) {}
    private itemListRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getRefreshList(): Observable<any> { return this.itemListRefresh.asObservable()}  //recieve
    public setRefreshList(value: any):void { this.itemListRefresh.next(value)} //send

    private giftsRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getRefreshGift(): Observable<any> { return this.giftsRefresh.asObservable()}  //recieve
    public setRefreshGift(value: any):void { this.giftsRefresh.next(value)} //send

    private editListRefresh:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    public getRefreshEditList(): Observable<boolean> { return this.editListRefresh.asObservable()}  //recieve
    public setRefreshEditList(value: boolean):void { this.editListRefresh.next(value)} //send
  addItemToCart(form:any){
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/cart/create`,formData)
  }

  addToWishList(type:any,id:any){
    const formData:any = new FormData()
    switch (type) {
      case 'product' : {
        formData.append('product_id',id)
        break; 
      }
      case 'service' : {
        formData.append('service_id',id)
        break; 
      }
    }
    return this.http.post(`${environment.endpoint}/client/wishlist/toggle`,formData)
  }

  cartShow() {
    return this.http.post(`${environment.endpoint}/cart/show`,null)
  }
   
  cartUpdate(form:any) {
 
    // formData.append('cart_item_id',form?.cart_item_id)
    // formData.append('quantity',form?.quantity)
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
   }

    return this.http.post(`${environment.endpoint}/cart/update`,formData)
  }

  cartDelete(cart_item_id:any){
    const formData:any = new FormData()
    formData.append('cart_item_id',cart_item_id)
    return this.http.post(`${environment.endpoint}/cart-item/delete`,formData)
  }
}
