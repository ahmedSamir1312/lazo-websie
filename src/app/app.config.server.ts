import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './helpers/jwt.interceptor';
import { provideClientHydration } from '@angular/platform-browser';
import { errorInterceptor } from './helpers/error.interceptor';
 
 
// import { PublicService } from './public.service';
const serverConfig: ApplicationConfig = {
  providers: [
  
    provideServerRendering(),
    provideClientHydration(),
    provideAnimations(),
    provideToastr(),
    provideHttpClient(withInterceptors([jwtInterceptor,errorInterceptor]))

   
  ] 
  // provideAnimations(), 
  //provideToastr()
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
