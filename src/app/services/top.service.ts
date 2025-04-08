import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
}) 
export class TopService {
  private searchRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getPublicSearchRefresh(): Observable<any> { return this.searchRefresh.asObservable()}  //recieve
  public setPublicSearchRefresh(value: any):void { this.searchRefresh.next(value)} //send

  private topFilterRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getTopFilterRefresh(): Observable<any> { return this.topFilterRefresh.asObservable()}  //recieve
  public setTopFilterRefresh(value: any):void { this.topFilterRefresh.next(value)} //send

  // private loacalsearchRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  // public getLocalSearchRefresh(): Observable<any> { return this.loacalsearchRefresh.asObservable()}  //recieve
  // public setLocalSearchRefresh(value: any):void { this.loacalsearchRefresh.next(value)} //send

  
  private tabRefresh:BehaviorSubject<any> = new BehaviorSubject<any>('');
  public getTabRefresh(): Observable<any> { return this.tabRefresh.asObservable()}  //recieve
  public setTabRefresh(value: any):void { this.tabRefresh.next(value)} //send
  constructor() { }
}
