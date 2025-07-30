import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RefactorCheckoutService {
  private itemListRefresh:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  public getFormValidation(): Observable<boolean> { return this.itemListRefresh.asObservable()}  //recieve
  public setFormValidation(value: boolean):void { this.itemListRefresh.next(value)} //send

  public stop_someone_case_order = signal(false);
  
  changeStopOrderCase(status:boolean) {
    this.stop_someone_case_order.set(status); 
  }

  constructor() { }


}
