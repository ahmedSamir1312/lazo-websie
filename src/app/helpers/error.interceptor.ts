import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  return next(req).pipe(catchError(err => {
    switch (err.status) {
        case 401:
          toastr.error(err.error?.message,'ليس لديك صلاحيات');  
        break;
        case 404:
          toastr.error(err.error.message,'خطأ' );  
        break;
        // case 422:
        // toastr.error(err.error.message);  
        // break;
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
