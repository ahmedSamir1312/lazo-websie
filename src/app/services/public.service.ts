import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable} from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})

export class PublicService {
  
  private cartRefresh:BehaviorSubject<any> = new BehaviorSubject<any>(sessionStorage.getItem('cart_count')||0);
  public getCartNotificationRefresh(): Observable<any> { return this.cartRefresh.asObservable()}  //recieve
  public setCartNotificationRefresh(value: any):void { this.cartRefresh.next(value)} //send
 
  private countriesRefresh:BehaviorSubject<any> = new BehaviorSubject<any>(null);
  public getCountriesRefresh(): Observable<any> { return this.countriesRefresh.asObservable()}  //recieve
  public setCountriesRefresh(value: any):void { this.countriesRefresh.next(value)} //send

  private homeRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getPublicHomeRefresh(): Observable<any> { return this.homeRefresh.asObservable()}  //recieve
  public setPublicHomeRefresh(value: any):void { this.homeRefresh.next(value)} //send

  private lang:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getLanguage(): Observable<any> { return this.lang.asObservable()}  //recieve
  public setLanguage(value: any):void { this.lang.next(value)} //send

 public homeBanners= new BehaviorSubject<Array<any>>([]);
 public homeCategories:BehaviorSubject<any> = new BehaviorSubject([])
 public homeOccasions= new BehaviorSubject<Array<any>>([]);
 
 public homeTopRatedProducts= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedProviders= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedServices= new BehaviorSubject<Array<any>>([]);

 public count = signal(0);
 
    constructor(private http:HttpClient) {
    
    }

    setCount(cart_items_sum:any) {
      this.count.set(cart_items_sum.toFixed(2)); 
    }
 
    Home():any{
      const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
      if(Object.keys(selected_countries).length==0) { 
        return this.http.get(`${environment.endpoint}/home?from_web=${1}`) 
      }
      else if(selected_countries?.city_id) {
        return this.http.get(`${environment.endpoint}/home?from_web=${1}&city_id=${selected_countries?.city_id}`) 
      }
    }

    allCategoris() {
      return this.http.get(`${environment.endpoint}/categories`)
    }

    allCountries() {
      return this.http.get(`${environment.endpoint}/countries`)
    }

    getCityByCountryId(country_id:any){
      return this.http.get(`${environment.endpoint}/cities?country_id=${country_id}`) 
    }
 
    allCities() {
      return this.http.get(`${environment.endpoint}/cities`)
    }
 
    allGiftBoxs(){
      return this.http.get(`${environment.endpoint}/gift-boxes`)
    }

    allGiftCards(){
      return this.http.get(`${environment.endpoint}/gift-cards`)
    }
    uploadFiles(files:any){
    const formData:any = new FormData()
     if(files.length!=0) {
       for(let i=0 ; i<files.length ; i++){
         formData.append('files'+'['+i+']' ,files[i])
       }
     }
     return this.http.post(`${environment.endpoint}/upload/files`,formData)
    }

   getLocationName(long: any,lat: any , accessToken:any){
    return this.http.get(`https://api.mapbox.com/geocoding/v5/mapbox.places/${long},${lat}.json?types=poi&access_token=${accessToken}`)
   }

   allNotification(){
    return this.http.get(`${environment.endpoint}/client/notifications?page=${1}&from_web=${1}`)
   }

   readNotification(notification_id:any) {
    const formData=new FormData()
    formData.append('notification_id',notification_id)
    return this.http.post(`${environment.endpoint}/client/notification/read`,formData)
   }

   generateIconFromDescription(description: string): Observable<any> {
    return this.http.post<any>('https://api.openai.com/v1/images/generations', {
      prompt: description,
      n: 1,
      size: '512x512',
    }, {
      headers: {
        'Authorization': 'Bearer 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' // Replace with your OpenAI API key
      }
    });
   }


    appInfo() {
      return this.http.get(`${environment.endpoint}/app-info`)
    }
}
