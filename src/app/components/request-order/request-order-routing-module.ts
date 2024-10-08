 import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutPageComponent } from './checkout/checkout-page/checkout-page.component';
 

const routes: Routes = [
    { path:'checkout', component: CheckoutPageComponent}, //, resolve:{data:checkoutResolver}
 
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule {}
 