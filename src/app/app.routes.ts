import { Routes } from '@angular/router';
import { FilterComponent } from './components/filter/filter.component';
import { HomeComponent } from './components/home/home.component';
 
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
 
export const routes: Routes = [
    {
        path:'',
        component:AppLayoutComponent ,
        children:[

          { path:'', component: HomeComponent },
          { path:'filter', component: FilterComponent }
       

        // { 
        //     path:'',
        //     // loadChildren:()=>import('').then(m=>m.)
        // }
        ]
}
];
