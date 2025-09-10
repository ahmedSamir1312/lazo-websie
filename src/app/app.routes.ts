import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { TreeComponent } from './tree/tree.component';

export const routes: Routes = [
  // {
  //   path: '',
  //   redirectTo: '',
  //   pathMatch: 'full'
  // },
  {
    path: 'auth',
    component: AuthLayoutComponent,  
    loadChildren: () => import('./components/auth/auth-routing-module').then((m) => m.AuthRoutingModule)
  },
  { 
    path:'',
    component:AppLayoutComponent,
    children:[
      {path:'tree', component:TreeComponent},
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
      //  {
      //   path:'',
      //   loadChildren: () => import('./components/saved-addresses/addresses-routing-module').then(m => m.AddressesRoutingModule)
      // },
       
    ] 
  },
  
];
 
   
 