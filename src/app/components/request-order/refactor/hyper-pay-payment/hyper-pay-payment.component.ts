import { Component, OnInit } from '@angular/core';
import { HyperpayLoaderService } from '../../../../services/hyperpay-loader.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-hyper-pay-payment',
  standalone: true,
  imports: [CommonModule,FormsModule ,ReactiveFormsModule],
  templateUrl: './hyper-pay-payment.component.html',
  styleUrl: './hyper-pay-payment.component.scss'
})
export class HyperPayPaymentComponent implements OnInit {
  checkoutId:any =null
  constructor( private hyperpay:HyperpayLoaderService , private router:Router , private route:ActivatedRoute) {
   
  }

  ngOnInit(): void {
 
  }

  ngAfterViewInit(): void {
    this.loadHyperpay();
  }

  private async loadHyperpay() {
    this.checkoutId = sessionStorage.getItem('checkoutId') || this.route.snapshot.queryParamMap.get('checkoutId');
    if (!this.checkoutId) { 
        // console.error('No checkoutId found! Hyperpay widget will not load.');
        return;
    }
  

    const scriptOptions = document.createElement('script');
    scriptOptions.text = `
      var wpwlOptions = {
        checkoutId: "${this.checkoutId}",
        style: "plain"
      };
    `;
    document.head.appendChild(scriptOptions);

    try {
      await this.hyperpay.loadWidgetScript(this.checkoutId);
      console.log('Hyperpay widget should now appear!');
    } catch (err) {
      console.error('Failed to load Hyperpay widget', err);
    }

    window.addEventListener('hyperpay-success', () => {
      this.router.navigate(['/payment']); // redirect لصفحة النجاح
    });
  }


}
