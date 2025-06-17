import {  HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
 
import { environment } from '../../environments/environment';
import { PublicService } from '../services/public.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  let isLoggedInToken:any  , isLoggedInSession:any 
    let lang='en';
    const isApiUrl = req.url.startsWith(environment.endpoint);
    const service =inject(PublicService)
 
    isLoggedInToken = localStorage.getItem('token')
    isLoggedInSession = localStorage.getItem('session_id')  

    service.getLanguage().subscribe((res:any)=>{
      if(res) {
       lang=res
      }else if (JSON.stringify(localStorage.getItem('lang')).length!=0) {
       lang=JSON.stringify(localStorage.getItem('lang'))
      }
      else {
        lang="en"
      }
  })
 console.log("DDDDD",lang)
  //console.log("JwtInterceptor" ,isLoggedInToken ,isLoggedInSession)
  // || (isLoggedInSession && isApiUrl)
    req = req.clone({
      setHeaders: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        Accept: "application/json",
        "Access-Control-Allow-Origin": "*",
        lang:lang,
      },
     headers: isLoggedInSession ? req.headers.set('session_id', `${isLoggedInSession}`) : req.headers.set('Authorization', `Bearer ${isLoggedInToken}`)
     
    });
  
  return next(req);
};
 
 
    