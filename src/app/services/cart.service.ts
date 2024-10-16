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
    public getRefreshSelectedList(): Observable<any> { return this.itemListRefresh.asObservable()}  //recieve
    public setRefreshSelectedList(value: any):void { this.itemListRefresh.next(value)} //send

    private giftsRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getRefreshGift(): Observable<any> { return this.giftsRefresh.asObservable()}  //recieve
    public setRefreshGift(value: any):void { this.giftsRefresh.next(value)} //send

    // private deleteCartItemRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    // public getCartDeleteItem(): Observable<any> { return this.deleteCartItemRefresh.asObservable()}  //recieve
    // public setCartDeleteItem(value: any):void { this.deleteCartItemRefresh.next(value)} //send


    //To remove (product/service) from wishlist page when toggle heart icon 
    private deleteWishlistItemRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getWishlistDeleteItem(): Observable<any> { return this.deleteWishlistItemRefresh.asObservable()}  //recieve
    public setWishlistDeleteItem(value: any):void { this.deleteWishlistItemRefresh.next(value)} //send
 
  addItemToCart(form:any){
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
    }
    return this.http.post(`${environment.endpoint}/cart/create`,formData)
  }

  cartShow(session_id:any) {
    if(session_id){
      const formData:any = new FormData()
      formData.append('session_id',session_id)
      return this.http.post(`${environment.endpoint}/cart/show`,formData )
    }else {
      return this.http.post(`${environment.endpoint}/cart/show`,null )
    }
     
    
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
  wishlistShow(search:any){
    if(search!='') {
      let lang:any= localStorage.getItem('lang')
      if(lang && lang=='ar') {
        return this.http.get(`${environment.endpoint}/client/wishlist/show?search_by_name_ar=${search}`)
      }
      else {
        return this.http.get(`${environment.endpoint}/client/wishlist/show?search_by_name_en=${search}`)
      }
    }
    else {
      return this.http.get(`${environment.endpoint}/client/wishlist/show`)
    } 
   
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
  instantOrder(form:any){
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
   }
   return this.http.post(`${environment.endpoint}/client/instant-order/create`,formData)
     
  }
}
