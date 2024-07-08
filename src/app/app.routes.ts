import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
 
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
 
export const routes: Routes = [
    {
        path:'',
        component:AppLayoutComponent ,
        children:[

          { path:'', component: HomeComponent }
            











        // { 
        //     path:'',
        //     // loadChildren:()=>import('').then(m=>m.)
        // }
        ]
}
];
