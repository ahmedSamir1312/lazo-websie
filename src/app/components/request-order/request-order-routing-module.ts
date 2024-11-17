 import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { authGuard } from '../../guards/auth.guard';
 
import { CheckoutPageComponent } from './checkout/checkout-page/checkout-page.component';
import { OrderDetailsComponent } from './orders/order-details/order-details.component';
import { OrderTabsComponent } from './orders/order-tabs/order-tabs.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
 

const routes: Routes = [
  { path:'orders', component: OrderTabsComponent},
  { path:':name/:type/:id', component: OrderDetailsComponent} ,
  { path:'checkout', component: CheckoutPageComponent} ,
  { path:'payment', component: PaymentSuccessComponent}  
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule {}
 