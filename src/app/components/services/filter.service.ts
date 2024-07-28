import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  
  private titleRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshTitle(): Observable<any> { return this.titleRefresh.asObservable()}  //recieve
  public setRefreshTitle(value: any):void { this.titleRefresh.next(value)} //send

  private filterResultRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getRefreshResult(): Observable<any> { return this.filterResultRefresh.asObservable()}  //recieve
  public setRefreshResult(value: any):void { this.filterResultRefresh.next(value)} //send


  private sideFilterRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getSideFilterRefresh(): Observable<any> { return this.sideFilterRefresh.asObservable()}  //recieve
  public setSideFilterRefresh(value: any):void { this.sideFilterRefresh.next(value)} //send

    
  private tabRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getTabRefreshRefresh(): Observable<any> { return this.tabRefresh.asObservable()}  //recieve
  public setTabRefreshRefresh(value: any):void { this.tabRefresh.next(value)} //send

  
  constructor(private http:HttpClient) {}


  filterTopSeller(form:any,store:any){
    let storageForm:any ={}
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null&& !Array.isArray(value)) {
        formData.append(key,`${value}`)
        storageForm[key] = value
      }
      else if(Array.isArray(value) && value.length!=0) {
        for(let i=0 ; i<value.length ; i++){
          if(value[i]!='') {
            formData.append( key+'['+i+']' , value[i])
            storageForm[key] = value
          }
        }
      }
    }

    if(store=='web') {
      sessionStorage.setItem('web',JSON.stringify(storageForm))
    }
    return this.http.post(`${environment.endpoint}/top-sellers/filter`,formData)
    
  }

  filterTopProductService(form:any,store:any){
    let storageForm:any ={}
    const formData:any = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if(value!=null&& !Array.isArray(value)) {
        formData.append(key,`${value}`)
        storageForm[key] = value
      }
      else if(Array.isArray(value) && value.length!=0) {
        for(let i=0 ; i<value.length ; i++){
          if(value[i]!='') {
            storageForm[key] = value
            formData.append( key+'['+i+']' , value[i])
          }
        }
      }
    }
    

    if(store=='web') {
      sessionStorage.setItem('web',JSON.stringify(storageForm))
    }
   
    return this.http.post(`${environment.endpoint}/top-products-services/filter`,formData)

    
    
  }
}
