import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { DetailsService } from '../services/details.service';

export const sellerDetailsResolver: ResolveFn<any> = (route, state) => {
  const Id:any = route.paramMap.get('id');
  const Type:any = route.paramMap.get('type');
  const seller = inject(DetailsService);
  return seller.sellerDetails(Type,Id);
};
