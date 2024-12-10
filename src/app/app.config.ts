import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FeatherModule } from 'angular-feather';
import { ChevronLeft, ChevronRight} from 'angular-feather/icons';
 
import {  HttpClient, HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { PublicService } from './services/public.service';
import { FilterService } from './services/filter.service';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { DetailsService } from './services/details.service';
import { jwtInterceptor } from './helpers/jwt.interceptor';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';
import { ProfileService } from './services/profile.service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { UrlService } from './services/url.service';
import { OrdersService } from './services/orders.service';
import { errorInterceptor } from './helpers/error.interceptor';
import { RefactorCheckoutService } from './services/refactor-checkout.service';
import { NgxSpinnerModule } from '@hardpool/ngx-spinner';
 
const icons = {
  ChevronRight,
  ChevronLeft,
};

 
export const appConfig: ApplicationConfig = {
   providers: [ importProvidersFrom(HttpClientModule),provideRouter(routes), provideClientHydration(), provideAnimationsAsync()   // required animations module
    , importProvidersFrom(FeatherModule.pick(icons)) ,UrlService , PublicService , FilterService , DetailsService ,AuthService ,CartService ,OrdersService,ProfileService, RefactorCheckoutService, provideAnimations(),provideToastr({
      timeOut: 5000,        // Duration in milliseconds
      positionClass: 'toast-bottom-left', // Position of toast on the screen
      preventDuplicates: true, // Prevent duplicate toasts
      closeButton: true,   // Show a close button on the toast
      progressBar: true,   // Show a progress bar
    }) ,NgxSpinnerModule  ,
    BrowserAnimationsModule,
    provideHttpClient(withInterceptors([jwtInterceptor ,errorInterceptor])) , provideRouter(routes, withComponentInputBinding()),BsModalService
    ] 
};
   