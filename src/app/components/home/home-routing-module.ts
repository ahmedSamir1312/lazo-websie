import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { profileResolver } from '../../resolvers/profile.resolver';
import { HomePageComponent } from './home-page/home-page.component';

// import { ProfileComponent } from './profile/profile/profile.component';
// import { ProfileEditComponent } from './profile/profile-edit/profile-edit.component';

const routes: Routes = [
  { path:'', component: HomePageComponent }, 
  // { path:'profile', component: ProfileComponent ,resolve :{data:profileResolver}},
  // { path:'profile-edit', component: ProfileEditComponent ,resolve :{data:profileResolver}},
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule {}
