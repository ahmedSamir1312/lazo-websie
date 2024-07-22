import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FeatherModule } from 'angular-feather';
import { ChevronLeft, ChevronRight} from 'angular-feather/icons';
 
import { HttpClientModule } from '@angular/common/http';
import { PublicService } from './components/services/public.service';
import { FilterService } from './components/services/filter.service';

const icons = {
  ChevronRight,
  ChevronLeft,
};
export const appConfig: ApplicationConfig = {
   providers: [importProvidersFrom(HttpClientModule),provideRouter(routes), provideClientHydration(), provideAnimationsAsync() , importProvidersFrom(FeatherModule.pick(icons)), PublicService ,FilterService]
};
  