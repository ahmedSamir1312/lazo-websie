import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
// import { PublicService } from './public.service';
const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideAnimations(),
    provideToastr()
  ] 
  // provideAnimations(), 
  //provideToastr()
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
