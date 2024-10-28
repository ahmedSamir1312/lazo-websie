import {  HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  let isLoggedInToken:any  , isLoggedInSession:any 
  const isApiUrl = req.url.startsWith(environment.endpoint);
  
    isLoggedInToken = localStorage.getItem('token')
    isLoggedInSession = localStorage.getItem('session_id')  
  //console.log("JwtInterceptor" ,isLoggedInToken ,isLoggedInSession)
   // || (isLoggedInSession && isApiUrl)
    req = req.clone({
      setHeaders: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        Accept: "application/json",
        "Access-Control-Allow-Origin": "*",
        lang:'en',
      },
     headers: isLoggedInSession ? req.headers.set('session_id', `${isLoggedInSession}`) : req.headers.set('Authorization', `Bearer ${isLoggedInToken}`)
     
    });
  
  return next(req);
};
 
 
    