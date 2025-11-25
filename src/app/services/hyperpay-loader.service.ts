import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HyperpayLoaderService {

  constructor() { }

  // loadWidgetScript(checkoutId: string, integrity: string, nonce: string, env: 'test'|'prod') {
  //   return new Promise<void>((resolve, reject) => {
  //     const script = document.createElement('script');
  //     script.src = `https://test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`;
  //     script.onload = () => resolve();
  //     script.onerror = (err) => reject(err);
  //     document.body.appendChild(script);
  //   });
  // }
 loadWidgetScript(checkoutId: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
   // script.src = `https://oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`;
    script.src = `https://test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`;
    script.onload = () => resolve();
    script.onerror = (err) => reject(err);
    document.body.appendChild(script);
  });
}
 



}
