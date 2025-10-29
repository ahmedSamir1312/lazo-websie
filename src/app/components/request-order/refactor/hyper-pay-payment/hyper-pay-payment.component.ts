import { Component, OnInit } from '@angular/core';
import { HyperpayLoaderService } from '../../../../services/hyperpay-loader.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'hyper-pay-payment',
  standalone: true,
  imports: [CommonModule,FormsModule ,ReactiveFormsModule ,TranslateModule], 
  templateUrl: './hyper-pay-payment.component.html',
  styleUrl: './hyper-pay-payment.component.scss'
})
export class HyperPayPaymentComponent implements OnInit {
  checkoutId:any =null;
  widgetLoaded = false; 
  data:any;
  constructor( private hyperpay:HyperpayLoaderService , private router:Router , private route:ActivatedRoute , public modalRef: BsModalRef) { }
  ngOnInit(): void {
   console.log("checkoutId",this.data)
  }

  ngAfterViewInit(): void {
    this.loadHyperpay();
  }

  private async loadHyperpay() {
    this.checkoutId = sessionStorage.getItem('checkoutId');
    if (!this.checkoutId) return;
  
    const scriptOptions = document.createElement('script');
    scriptOptions.text = `
      var wpwlOptions = {
        checkoutId: "${this.checkoutId}",
        shopperResultUrl: "https://lazo.sa/payment",
        style: {
          // 🔹 تخصيص ألوان وأزرار وحقول
          formButton: {
            backgroundColor: '#28a745',
            color: '#fff',
            borderRadius: '6px',
            border: 'none',
            padding: '12px 20px',
            fontSize: '16px'
          },
          labels: {
            color: '#444',
            fontSize: '14px'
          },
          input: {
            border: '1px solid #ccc',
            borderRadius: '6px',
            padding: '10px'
          }
        },  // ✅ أغلقي style هنا صح — مفيش فاصلة بعد كده
  
        onReady: function() {
          window.dispatchEvent(new CustomEvent('hyperpay-ready'));
        },
        onPaymentCompleted: function(result) {
          console.log('✅ Payment completed:', result);
          if (result?.status === 'success' || result?.status === 'pending') {
            window.location.href = '/payment';
          } else {
            window.location.href = '/payment';
          }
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
  
    window.addEventListener('hyperpay-done', (event: any) => {
      const result = event.detail;
      console.log('🎯 Payment done event:', result);
  
      if (result?.status === 'success' || result?.status === 'pending') {
        this.router.navigate(['/payment']);
      } else {
        this.router.navigate(['/payment']);
      }
    });
  }
  
}
