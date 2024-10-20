 import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { productDetailsResolver } from '../../resolvers/product-details.resolver';
import { CheckoutPageComponent } from './checkout/checkout-page/checkout-page.component';
import { OrderDetailsComponent } from './orders/order-details/order-details.component';
import { OrderTabsComponent } from './orders/order-tabs/order-tabs.component';
 

const routes: Routes = [
    { path:'checkout', component: CheckoutPageComponent}, //, resolve:{data:checkoutResolver}
    { path:'orders', component: OrderTabsComponent},
    { path:'orders/:id', component: OrderDetailsComponent} 
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule {}
 