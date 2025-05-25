import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HttpClient, HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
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
// import { NgxSpinnerModule } from '@hardpool/ngx-spinner';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { MatDialogModule } from '@angular/material/dialog';
import { EventEmitterService } from './services/event-emitter.service';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
// const icons = {
//   ChevronRight,
//   ChevronLeft,
// };
import { NgxSpinnerModule } from 'ngx-spinner';
export function HttpLoaderFactory(httpClient: HttpClient) {
  return  new  TranslateHttpLoader(httpClient, './assets/i18n/', '.json');
}

export const appConfig: ApplicationConfig = { 
   providers: [
     importProvidersFrom(HttpClientModule),
    
     provideClientHydration(), 
     provideAnimationsAsync() ,
    //  importProvidersFrom(FeatherModule.pick(icons)) ,
    // importProvidersFrom( FeatherModule.pick({ ChevronRight, ChevronLeft })) ,
     provideAnimations(),
     provideToastr({timeOut: 10000, positionClass: 'toast-bottom-left',  preventDuplicates: true, closeButton: true,  progressBar: true}),
     provideHttpClient(withInterceptors([jwtInterceptor ,errorInterceptor])  ) ,
    //  provideRouter(routes),
     provideRouter(routes,  withRouterConfig({ onSameUrlNavigation: 'reload' })),
 
    NgxSpinnerModule  ,
    //  FontAwesomeModule,
     BrowserAnimationsModule,
     BsModalService,
     TranslateService,
     UrlService ,
     PublicService ,
     FilterService , 
     DetailsService ,
     AuthService ,
     CartService ,
     OrdersService,
     ProfileService,
     RefactorCheckoutService,
     EventEmitterService,
     MatDialogModule,
    importProvidersFrom(TranslateModule.forRoot({
    defaultLanguage: 'en',
        loader: {
            provide: TranslateLoader,
            useFactory: (HttpLoaderFactory),
            deps: [HttpClient]
        },
   }))
  ] 
};
   
 