import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
 
export const routes: Routes = [
    {
        path:'',
        component:AppLayoutComponent ,
        children:[
        // { 
        //     path:'',
        //     // loadChildren:()=>import('').then(m=>m.)
        // }
        ]
}
];
