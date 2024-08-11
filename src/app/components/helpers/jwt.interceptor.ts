import { HTTP_INTERCEPTORS, HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
 // const isLoggedIn = localStorage.getItem('token')  
 // const isApiUrl = req.url.startsWith(environment.endpoint);
  // console.log('===============JwtInterceptor=============',isLoggedIn )
   
   // if (isLoggedIn && isApiUrl) {
      req = req.clone({
           setHeaders: {
               Accept: "application/json",
               "Access-Control-Allow-Origin": "*",
               lang:'en',
             //  Authorization: `Bearer ${isLoggedIn}`
           }
       });
  //}
 
  return next(req);
};
 
 
    