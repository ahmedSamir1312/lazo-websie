import { Component, OnInit } from '@angular/core';
import { HyperpayLoaderService } from '../../../../services/hyperpay-loader.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-hyper-pay-payment',
  standalone: true,
  imports: [CommonModule,FormsModule ,ReactiveFormsModule ,TranslateModule], 
  templateUrl: './hyper-pay-payment.component.html',
  styleUrl: './hyper-pay-payment.component.scss'
})
export class HyperPayPaymentComponent implements OnInit {
  checkoutId:any =null;
  widgetLoaded = false; 

  constructor( private hyperpay:HyperpayLoaderService , private router:Router , private route:ActivatedRoute) { }
  ngOnInit(): void {
 
  }

  ngAfterViewInit(): void {
    this.loadHyperpay();
  }

  private async loadHyperpay() {
    this.checkoutId = sessionStorage.getItem('checkoutId') || this.route.snapshot.queryParamMap.get('checkoutId');
    if (!this.checkoutId) return;

    const scriptOptions = document.createElement('script');
    scriptOptions.text = `
      var wpwlOptions = {
        checkoutId: "${this.checkoutId}",
        style: "plain",
        onReady: function() {
          // ⚡ لما يكون الـ widget جاهز، نحدث الحالة
          window.dispatchEvent(new CustomEvent('hyperpay-ready'));
        }
      };
    `;
    document.head.appendChild(scriptOptions);

    try {
      await this.hyperpay.loadWidgetScript(this.checkoutId);
      console.log('Hyperpay widget loaded!');
      this.widgetLoaded = true;
    } catch (err) {
     this.widgetLoaded = false;
      console.error('Failed to load Hyperpay widget', err);
    }
 
    window.addEventListener('hyperpay-ready', () => {
      this.widgetLoaded = true; 
    });

   
    window.addEventListener('hyperpay-success', () => {
      this.router.navigate(['/payment']);
    });
  }
}
