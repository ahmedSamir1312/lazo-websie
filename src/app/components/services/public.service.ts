import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
 
 
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class PublicService {
  
  private searchRefresh:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  public getPublicSearchRefresh(): Observable<boolean> { return this.searchRefresh.asObservable()}  //recieve
  public setPublicSearchRefresh(value: boolean):void { this.searchRefresh.next(value)} //send


 public homeBanners= new BehaviorSubject<Array<any>>([]);
 public homeCategories= new BehaviorSubject<Array<any>>([]);
 public homeOccasions= new BehaviorSubject<Array<any>>([]);
 
 public homeTopRatedProducts= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedProviders= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedServices= new BehaviorSubject<Array<any>>([]);

 constructor(private http:HttpClient) {}
  Home(){
    return this.http.get(`${environment.endpoint}/home?from_web=${1}`)
  }

  allCategoris() {
    return this.http.get(`${environment.endpoint}/categories`)
  }
}
