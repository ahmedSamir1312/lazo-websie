import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RefactorCheckoutService {
  public ready_to_pay = signal(false);
   
  private itemListRefresh:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  public getFormValidation(): Observable<boolean> { return this.itemListRefresh.asObservable()}  //recieve
  public setFormValidation(value: boolean):void { this.itemListRefresh.next(value)} //send

  public stop_someone_case_order = signal(false);
  
  changeStopOrderCase(status:boolean) {
    this.stop_someone_case_order.set(status); 
  }

  setPaymentStatus(payment_status:any) {
    this.ready_to_pay.set(payment_status); 
  }
 
  constructor(private http:HttpClient) { }

  timePeriodShifts(){
    return this.http.get(`${environment.endpoint}/delivery-periods`)
     
  }
}
