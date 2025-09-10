import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  
  private titleRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshTitle(): Observable<any> { return this.titleRefresh.asObservable()}  //recieve
  public setRefreshTitle(value: any):void { this.titleRefresh.next(value)} //send

  //close side filter and send data to parent
  private sideFilterResultRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshSideFilter(): Observable<any> { return this.sideFilterResultRefresh.asObservable()}  //recieve
  public setRefreshSideFilter(value: any):void { this.sideFilterResultRefresh.next(value)} //send
 
  private sideFilterRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getSideFilterRefresh(): Observable<any> { return this.sideFilterRefresh.asObservable()}  //recieve
  public setSideFilterRefresh(value: any):void { this.sideFilterRefresh.next(value)} //send
 
  private tabRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getTabRefresh(): Observable<any> { return this.tabRefresh.asObservable()}  //recieve
  public setTabRefresh(value: any):void { this.tabRefresh.next(value)} //send

  constructor(private http:HttpClient) {}

  filterTopSeller(form:any){
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null&& !Array.isArray(value) && !(key == 'shipment_type' && value == 'all')) {
        formData.append(key,`${value}`)
      }
      else if(Array.isArray(value) && value.length!=0) {
        for(let i=0 ; i<value.length ; i++){
          if(value[i]!='') {
            formData.append( key+'['+i+']' , value[i])
          }
        }
      }
    }
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
    if(Object.keys(selected_countries).length!=0 && selected_countries?.city_id) { 
      formData.append('city_id',selected_countries?.city_id)
    }
    return this.http.post(`${environment.endpoint}/top-sellers/filter`,formData)
    
  }

  filterTopProductService(form:any){
    const formData:any = new FormData()
    for (const [key , value] of Object.entries(form)) {
      if( value!=null && !Array.isArray(value) && !(key == 'shipment_type' && value == 'all') ) {  
        formData.append(key,`${value}`)
      }
      else if(Array.isArray(value) && value.length!=0) {
        for(let i=0 ; i<value.length ; i++){
          if(value[i]!='' || value[i]!=null) {
           formData.append( key+'['+i+']' , value[i])
          }
        }
      }
    }
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
    if(Object.keys(selected_countries).length!=0 && selected_countries?.city_id) { 
      formData.append( 'city_id' ,selected_countries?.city_id)
    }
   
    return this.http.post(`${environment.endpoint}/top-products-services/filter`,formData)
  
  }

 
}
