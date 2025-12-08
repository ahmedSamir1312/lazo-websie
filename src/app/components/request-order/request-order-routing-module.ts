 import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../../guards/auth.guard';
// import { authGuard } from '../../guards/auth.guard';
 
// import { CheckoutPageComponent } from './checkout/checkout-page/checkout-page.component';
import { OrderDetailsComponent } from './orders/order-details/order-details.component';
import { OrderTabsComponent } from './orders/order-tabs/order-tabs.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { EmptyCartComponent } from './empty-cart/empty-cart.component';
 
 
import { RefactorCheckoutComponent } from './refactor/refactor-checkout/refactor-checkout.component';
// import { HyperPayPaymentComponent } from './refactor/hyper-pay-payment/hyper-pay-payment.component';
 
 

const routes: Routes = [
  { path:'orders', component: OrderTabsComponent, canActivate: [authGuard] },

  { path:'payment', component: PaymentSuccessComponent },

  // { path:'cart', component: EmptyCartComponent },

  { path:':name/:type/:id', component: OrderDetailsComponent, canActivate: [authGuard] },

  { path:':type', component: RefactorCheckoutComponent },
];

 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule {}
 