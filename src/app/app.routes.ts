import { Routes } from '@angular/router';
 
 
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
 
 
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
      {
        path:'',
        loadChildren: () => import('./components/home/home-routing-module').then(m => m.HomeRoutingModule)
      },
      {
        path:'',
        loadChildren: () => import('./components/filter/filter-routing-module').then(m => m.FilterRoutingModule)
      },
      
   ] 
},
  // {
  //     path:'', 
  //     component:AppLayoutComponent,
  //     children:[
  //       { path:'', component: HomePageComponent },
  //       { path:'filter', component: FilterPageComponent },
  //       { path:':type/:id', component: ProductDetailsComponent , resolve: { data: productDetailsResolver }, runGuardsAndResolvers: "always"},
  //       { path:'store/:type/:id', component: SellerDetailsComponent ,resolve :{data:sellerDetailsResolver}},
  //       { path:'profile', component: ProfileComponent ,resolve :{data:profileResolver}},
  //       { path:'profile-edit', component: ProfileEditComponent ,resolve :{data:profileResolver}},
  //       { path:'checkout', component: CheckoutPageComponent}, //, resolve:{data:checkoutResolver}
  //       { path:'wishlist', component: WishlistComponent}, 
         
  //     ]
  // }  
    
];
 
 
 