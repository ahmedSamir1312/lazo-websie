import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { profileResolver } from '../../resolvers/profile.resolver';
import { ProfileEditComponent } from './profile/profile-edit/profile-edit.component';
import { ProfileComponent } from './profile/profile/profile.component';
import { WishlistComponent } from './wishlist-collections/wishlist/wishlist.component';
import { AddressesComponent } from './saved-addresses/addresses/addresses.component';

const routes: Routes = [
    { path:'wishlist', component: WishlistComponent}, 
    { path:'profile', component: ProfileComponent ,resolve :{data:profileResolver}},
    { path:'profile-edit', component: ProfileEditComponent ,resolve :{data:profileResolver}},
    { path:'address', component: AddressesComponent}, 
];
  
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule {} 
 
 