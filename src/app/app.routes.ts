import { Routes } from '@angular/router';
import { HomeComponent } from './home/home/home.component';
import { AppLayoutComponent } from './components/layout/app-layout/app-layout.component';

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
