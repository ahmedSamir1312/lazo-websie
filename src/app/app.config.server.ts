import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
// import { PublicService } from './public.service';
const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // PublicService
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
