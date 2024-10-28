import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';
import { DetailsService } from '../services/details.service';
 

export const productDetailsResolver: ResolveFn<any> = (route, state) => {
  
 const Id:any = route.paramMap.get('id');
 const Type:any= route.paramMap.get('type');
 
 let obsArg = {}
 if(Type=='service'){ 
  // obsArg = {
  //  a : inject(DetailsService).serviceDetails(Id), 
  //  b : inject(DetailsService).serviceReviews(Id),
  // }
  return inject(DetailsService).serviceReviews(Id)
 }
 else {
  // obsArg ={  
  //   a : inject(DetailsService).productDetails(Id),
  //   b : inject(DetailsService).productReviews(Id),
  // }
  return inject(DetailsService).productReviews(Id) 
 }
 
//  return forkJoin(obsArg)
};
 