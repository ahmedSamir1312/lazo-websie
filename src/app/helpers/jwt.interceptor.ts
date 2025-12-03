import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { PublicService } from '../services/public.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const isApiUrl = req.url.startsWith(environment.endpoint);
  if (!isApiUrl) return next(req);

  const service = inject(PublicService);

  const isLoggedInToken = localStorage.getItem('token');
  const isLoggedInSession = localStorage.getItem('session_id');
  let lang :any= localStorage.getItem('lang') || 'en';
  service.getLanguage().subscribe((res:any)=>{
    console.log("getLanguage",res)
    if(res) {
      lang=res
    }

    else if(localStorage.getItem('lang')) {
      lang=localStorage.getItem('lang');
    }
     
  })
  console.log('Interceptor LANG:', lang);

  const headers: Record<string, string> = {
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    Accept: 'application/json',
    'Access-Control-Allow-Origin': '*',
    lang: lang,
  };

  if (isLoggedInSession) {
    headers['session_id'] = isLoggedInSession;
  } else if (isLoggedInToken) {
    headers['Authorization'] = `Bearer ${isLoggedInToken}`;
  }

  req = req.clone({ setHeaders: headers });

  return next(req);
};
