import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { TreeComponent } from './tree/tree.component';
import { AboutUsComponent } from './components/app-info/about-us/about-us.component';
import { FaqComponent } from './components/app-info/faq/faq.component';
import { PrivacyPolicyComponent } from './components/app-info/privacy-policy/privacy-policy.component';
import { TermsAndConditionsComponent } from './components/app-info/terms-and-conditions/terms-and-conditions.component';
import { ContactUsComponent } from './components/app-info/contact-us/contact-us.component';

export const routes: Routes = [
  
  {
    path: 'auth',
    component: AuthLayoutComponent,  
    loadChildren: () => import('./components/auth/auth-routing-module').then((m) => m.AuthRoutingModule)
  },
  { 
    path:'',
    component:AppLayoutComponent,
    children:[
      {path:'about-us', component: AboutUsComponent},
      {path:'contact-us', component: ContactUsComponent},
      {path:'faqs', component: FaqComponent},
      {path:'privacy-policy' , component:PrivacyPolicyComponent},
      {path:'terms-conditions' , component:TermsAndConditionsComponent},
      // {
      //   path:'app',
      //   loadChildren: () => import('./components/app-info/app-info-routing.module').then(m => m.AppInfoRoutingModule) 
      // },
      {
        path:'',
        loadChildren: () => import('./components/home/home-routing-module').then(m => m.HomeRoutingModule)
      },
      {
        path:'',
        loadChildren: () => import('./components/filter/filter-routing-module').then(m => m.FilterRoutingModule)
      },
      {
        path:'',
        loadChildren: () => import('./components/preview-details/preview-details-routing-module').then(m => m.DetailsRoutingModule)
      },
      {
        path:'',
        loadChildren: () => import('./components/account/account-routing-module').then(m => m.AccountRoutingModule)
      },
      {
        path:'',
        // canActivate: [authGuard],
        loadChildren: () => import('./components/request-order/request-order-routing-module').then(m => m.OrderRoutingModule)
      },
      
        
    ] 
  },
  
];
 
   
 