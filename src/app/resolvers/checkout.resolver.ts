import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PublicService } from '../services/public.service';

export const checkoutResolver: ResolveFn<any> = (route:ActivatedRouteSnapshot) => {
  const gifts = inject(PublicService);
  const cards = inject(PublicService);
 
  return forkJoin([
    cards.allGiftBoxs(),
    gifts.allGiftCards()  
  ])
  
};
 