import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { CartService } from '../services/cart.service';
import { PublicService } from '../services/public.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  const router = inject(Router);
  const service = inject(PublicService);
  const cart = inject(CartService);
  const auth = inject(AuthService);
  return next(req).pipe(catchError(err => {
    switch (err.status) {
        case 401:
          toastr.error(err.error?.message,'ليس لديك صلاحيات');  
        break;
        case 404:
          toastr.error(err.error.message,'خطأ' );  
        break;
        case 423:
        toastr.error(err.error.message,'خطأ');  
       
        router.navigate(['auth'])
        sessionStorage.removeItem('cart_count');
        localStorage.removeItem("current_admin");
        localStorage.removeItem("token") ;
        sessionStorage.removeItem('list')
        sessionStorage.removeItem('web')
        auth.currentUserSubject.next(null);
        service.setCartNotificationRefresh(0) 
        cart.setRefreshSelectedList({list:{} , in_cart:false})
        break;
        case 500:
          toastr.error('حدث خطأ غير معروف. حاول لاحقًا','خطأ تقني');  
        break;
        // default:fault:
        // toastr.error('حدث خطأ غير معروف. حاول لاحقًا','خطأ تقني'); 
        // break;
    }
    const error = err ;
    return throwError(error);      
  }))  
};
