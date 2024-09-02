import { HTTP_INTERCEPTORS, HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  let isLoggedInToken:any  , isLoggedInSession:any 
  const isApiUrl = req.url.startsWith(environment.endpoint);
  if (typeof localStorage !== 'undefined') {   
     isLoggedInToken = localStorage.getItem('token')  
     isLoggedInSession = localStorage.getItem('session_id') 
     console.log('===============JwtInterceptor=============',isLoggedInToken ,isLoggedInSession )
  }
   console.log('===============JwtInterceptor=============',isLoggedInToken ,isLoggedInSession )
   
    if ((isLoggedInToken && isApiUrl) || (isLoggedInSession && isApiUrl)) {
      req = req.clone({
           setHeaders: {
               Accept: "application/json",
               "Access-Control-Allow-Origin": "*",
               lang:'en',
             Authorization: `Bearer ${isLoggedInToken ? isLoggedInToken : isLoggedInSession}`
           }
       });
    } 
 
  return next(req);
};
 
 
    