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


    private editedListRefresh:BehaviorSubject<any> = new BehaviorSubject<any>([]);
    public getRefreshEditedList(): Observable<any> { return this.editedListRefresh.asObservable()}  //recieve
    public setRefreshEditedList(value: any):void { this.editedListRefresh.next(value)} //send


    private giftsRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
    public getRefreshGift(): Observable<any> { return this.giftsRefresh.asObservable()}  //recieve
    public setRefreshGift(value: any):void { this.giftsRefresh.next(value)} //send
 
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
  
  resetCart() {
    const session_id=  localStorage.getItem('session_id') 
    if(session_id) { 
      const formData:any = new FormData()
      formData.append('session_id',session_id)
      return this.http.post(`${environment.endpoint}/cart/delete`,formData)
    }
    else {
      return this.http.post(`${environment.endpoint}/cart/delete`,null)
    }  
  }
 
  cartShow(session_id:any) {
    let selected_city;
     const formData:any = new FormData()
    const city =JSON.parse(localStorage.getItem('selected_countries') || '{}')
    if(Object.keys(city).length!=0){ 
      selected_city =JSON.parse(localStorage.getItem('selected_countries')|| '{}');
    }

    if(session_id && selected_city){
      formData.append('session_id',session_id)
      formData.append('city_id',selected_city?.city_id)
      return this.http.post(`${environment.endpoint}/cart/show`,formData )
    }

    else {
      formData.append('city_id',selected_city?.city_id)
      return this.http.post(`${environment.endpoint}/cart/show`,formData )
    }
  }
 
  cartUpdate(form:any) {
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

  cartCalculate(form:any) {
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
   }
   return this.http.post(`${environment.endpoint}/cart/calculate`,formData)
     
  }

  cartInstantCalculate(form:any) {
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null) {
        formData.append(key,`${value}`)
      }
   }
   return this.http.post(`${environment.endpoint}/client/instant-order/calculate`,formData)
     
  }
 
  wishlistShow(search:any){
    if(search!='') {
      return this.http.get(`${environment.endpoint}/client/wishlist/show?search_by_name=${search}`)
    }
    else {
      return this.http.get(`${environment.endpoint}/client/wishlist/show`)
    } 
  }

  addToWishList(type:any,id:any,collection_id:any){
    const formData:any = new FormData()
    if(collection_id) {
      formData.append('collection_id',collection_id)
    }
   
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
 
 ////////////////////NEW APIs////////////////
  collectionShow() {
    return this.http.get(`${environment.endpoint}/client/wishlist/collections`)
  }
   
  collectionWishlist(collection_id:number) {
    return this.http.get(`${environment.endpoint}/client/wishlist/show?collection_id=${collection_id}`)
  }

  createCollection(name:string){
    const formData:any = new FormData()
    formData.append('name',name)
    return this.http.post(`${environment.endpoint}/client/wishlist/collection/create`,formData)
  }

  editCollection(form:any){
    const formData:any = new FormData()
    formData.append('name',form.name)
    formData.append('collection_id',form.collection_id)
    return this.http.post(`${environment.endpoint}/client/wishlist/collection/update`,formData)
  }
   
  deleteCollcetion(collection_id:number) {
    return this.http.delete(`${environment.endpoint}/client/wishlist/collection/delete?collection_id=${collection_id}`)
  }
  
  emptyCollection(collection_id:number) {
    return this.http.get(`${environment.endpoint}/client/wishlist/collection/reset?collection_id=${collection_id}`)
  }

 
}
