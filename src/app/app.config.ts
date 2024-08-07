import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FeatherModule } from 'angular-feather';
import { ChevronLeft, ChevronRight} from 'angular-feather/icons';
 
import { HttpClientModule } from '@angular/common/http';
import { PublicService } from './services/public.service';
import { FilterService } from './services/filter.service';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { DetailsService } from './services/details.service';
 
const icons = {
  ChevronRight,
  ChevronLeft,
};
export const appConfig: ApplicationConfig = {
   providers: [ importProvidersFrom(HttpClientModule),provideRouter(routes), provideClientHydration(), provideAnimationsAsync()   // required animations module
    , importProvidersFrom(FeatherModule.pick(icons)), PublicService , FilterService , DetailsService, provideAnimations(),provideToastr()
     ] // provideAnimations(), provideToastr()
};
   