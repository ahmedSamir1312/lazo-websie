import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TopService {
  private searchRefresh:BehaviorSubject<any> = new BehaviorSubject<any>(false);
  public getPublicSearchRefresh(): Observable<any> { return this.searchRefresh.asObservable()}  //recieve
  public setPublicSearchRefresh(value: any):void { this.searchRefresh.next(value)} //send

  private topFilterRefresh:BehaviorSubject<any> = new BehaviorSubject<any>(false);
  public getTopFilterRefreshRefresh(): Observable<any> { return this.topFilterRefresh.asObservable()}  //recieve
  public setTopFilterRefreshRefresh(value: any):void { this.topFilterRefresh.next(value)} //send
  constructor() { }
}
