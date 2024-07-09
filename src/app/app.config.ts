import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FeatherModule } from 'angular-feather';
import { ChevronLeft, ChevronRight} from 'angular-feather/icons';

const icons = {
  ChevronRight,
  ChevronLeft,
};
export const appConfig: ApplicationConfig = {
   providers: [provideRouter(routes), provideClientHydration(), provideAnimationsAsync() , importProvidersFrom(FeatherModule.pick(icons)),]
};
  