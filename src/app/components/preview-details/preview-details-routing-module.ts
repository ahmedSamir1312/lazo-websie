import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { productDetailsResolver } from '../../resolvers/product-details.resolver';
import { sellerDetailsResolver } from '../../resolvers/seller-details.resolver';
import { ProductDetailsComponent } from './product-details/product-details/product-details.component';
import { SellerDetailsComponent } from './store-details/seller-details/seller-details.component';
 
 
const routes: Routes = [
    { path:':type/:id', component: ProductDetailsComponent }, // , resolve: { data: productDetailsResolver }, runGuardsAndResolvers: "always"
    { path:'store/:type/:id', component: SellerDetailsComponent ,resolve :{data:sellerDetailsResolver}}, // ,resolve :{data:sellerDetailsResolver}
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailsRoutingModule {}