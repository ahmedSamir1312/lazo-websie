import { Routes } from '@angular/router';
// import { FilterComponent } from './components/filter-page/filter/filter.component';
// import { HomeComponent } from './components/home/home/home.component';
 
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { FilterPageComponent } from './components/filter/filter-page/filter-page.component';
import { HomePageComponent } from './components/home/home-page/home-page.component';
import { ProductDetailsComponent } from './components/product-details/product-details/product-details.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { VerifyComponent } from './components/auth/verify/verify.component';
import { productDetailsResolver } from './resolvers/product-details.resolver';
import { SellerDetailsComponent } from './components/store-details/seller-details/seller-details.component';
import { sellerDetailsResolver } from './resolvers/seller-details.resolver';
import { ProfileComponent } from './components/profile/profile/profile.component';
import { ProfileEditComponent } from './components/profile/profile-edit/profile-edit.component';
import { profileResolver } from './resolvers/profile.resolver';
import { CheckoutPageComponent } from './components/checkout/checkout-page/checkout-page.component';
import { checkoutResolver } from './resolvers/checkout.resolver';
import { WishlistComponent } from './components/wishlist/wishlist.component';
 
 
export const routes: Routes = [
   {
    path:'auth',
    component:AuthLayoutComponent ,
    children:[
      { path:'login', component: LoginComponent },
      { path:'signup', component: SignupComponent },
      { path:':from/:phone', component: VerifyComponent },
    ]
  } ,
  {
      path:'', 
      component:AppLayoutComponent,
      children:[
        { path:'', component: HomePageComponent },
        { path:'filter', component: FilterPageComponent },
        { path:':type/:id', component: ProductDetailsComponent , resolve: { data: productDetailsResolver }, runGuardsAndResolvers: "always"},
        { path:'store/:type/:id', component: SellerDetailsComponent ,resolve :{data:sellerDetailsResolver}},
        { path:'profile', component: ProfileComponent ,resolve :{data:profileResolver}},
        { path:'profile-edit', component: ProfileEditComponent ,resolve :{data:profileResolver}},
        { path:'checkout', component: CheckoutPageComponent}, //, resolve:{data:checkoutResolver}
        { path:'wishlist', component: WishlistComponent}, 
         
      ]
  }  
    
];
