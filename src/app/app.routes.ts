import { Routes } from '@angular/router';
// import { FilterComponent } from './components/filter-page/filter/filter.component';
// import { HomeComponent } from './components/home/home/home.component';
 
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { FilterPageComponent } from './components/filter/filter-page/filter-page.component';
import { HomePageComponent } from './components/home/home-page/home-page.component';
import { ProductDetailsComponent } from './components/details/product-details/product-details.component';
 
 
export const routes: Routes = [
    {
        path:'',
        component:AppLayoutComponent ,
        children:[
          { path:'', component: HomePageComponent },
          { path:'filter', component: FilterPageComponent },
          { path:':type/:id', component: ProductDetailsComponent },
           
       // { 
        //     path:'',
        //     // loadChildren:()=>import('').then(m=>m.)
        // }
        ]
}
];
