import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { StoreCategoriesProductsComponent } from '../store-categories-products/store-categories-products.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { RatingReviewComponent } from '../../product-details/rating-review/rating-review.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FilterStoreCategoriesComponent } from '../filter-store-categories/filter-store-categories.component';
import { BreakpointObserver } from '@angular/cdk/layout';
import { DetailsService } from '../../../../services/details.service';

@Component({
  selector: 'app-seller-details',
  standalone: true,
  imports: [CommonModule, TranslateModule, RouterModule, FormsModule, MatButtonModule, MatMenuModule, ReactiveFormsModule, NgSelectModule, MatTabsModule, StoreCategoriesProductsComponent, RatingReviewComponent, FilterStoreCategoriesComponent],
  templateUrl: './seller-details.component.html',
  styleUrl: './seller-details.component.scss',
})

export class SellerDetailsComponent implements OnInit, OnDestroy {
  public reciever: boolean = false;
  public checked_categories: any = [];
  public id: any = this.route.snapshot.params['id'];
  public type: any;
  public details: any;
  public categories: any = []
  statusIndex: any;
  matTabGroup: any = 0;
  public form!: FormGroup;
  public feedBack: any;
  searchText: any;
  searchArr: any = []
  isMobile: boolean = false;
  
  showProductsTab: boolean = true;
  showServicesTab: boolean = true;
  showReviewsTab: boolean = true;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private formbuilder: FormBuilder, 
    private observer: BreakpointObserver, 
    private details_service: DetailsService, 
    private translate: TranslateService
  ) {
    this.observer.observe(['(max-width:800px)']).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
        this.isMobile = true;
      }
      else {
        this.isMobile = false;
      }
    })

    // تحديث الـ type من الـ route مباشرة
    this.type = this.getTypeFromRouteParam(this.route.snapshot.params['type']);

    this.details_service.getRefreshSideCategoriesFilter().subscribe((value: any) => {
      if (value) {
        if (value?.selected && value?.selected.length != 0) {
          this.checked_categories = value?.selected
          this.reciever = value?.status
          sessionStorage.setItem('category_filter', JSON.stringify(this.checked_categories))
        }
      }
      else if (value == null) {
        this.checked_categories = []
        this.reciever = false
      }
    })
  }

  ngOnInit(): void {
    this.route.data.subscribe((res: any) => {
      this.reciever = false
      this.details = res?.data?.data;
      this.categories = this.details?.categories;

      // تحديث الـ type بناءً على الـ route الحالي
      this.type = this.getTypeFromRouteParam(this.route.snapshot.params['type']);
      
      // تحديث رؤية التابز
      this.updateTabVisibility();

      if (this.type == 'reviews') {
        this.feedBack = this.details;
      }
    });

    // الاستماع لتغييرات الـ route
    this.route.params.subscribe(params => {
      this.type = this.getTypeFromRouteParam(params['type']);
      this.updateTabVisibility();
    });
  }

  // دالة لتحويل رقم الـ type إلى نص
  getTypeFromRouteParam(typeParam: string): string {
    switch(typeParam) {
      case '0': return 'products';
      case '1': return 'services';
      case '2': return 'reviews';
      default: return 'products';
    }
  }

  // دالة للحصول على رقم الـ type من النص
  getTypeToRouteParam(typeText: string): string {
    switch(typeText) {
      case 'products': return '0';
      case 'services': return '1';
      case 'reviews': return '2';
      default: return '0';
    }
  }

  // دالة لتحديد رؤية الـ Tabs
  updateTabVisibility(): void {
    if (!this.details) return;

    // تحديث تبويب المراجعات
    this.showReviewsTab = this.details?.ratings_count > 0;

    // تحديد التاب المناسب بناءً على الـ type الحالي
    switch(this.type) {
      case 'products':
        // إذا كنا في تبويب المنتجات
        this.showProductsTab = true;
        
        // إذا كانت services_count == 0، نخفي تبويب الخدمات
        if (this.details?.services_count === 0) {
          this.showServicesTab = false;
        } else {
          this.showServicesTab = true;
        }
        
        // تحديد الـ selectedIndex بناءً على التاب المتاحة
        this.updateSelectedTabIndex();
        break;
        
      case 'services':
        // إذا كنا في تبويب الخدمات
        this.showServicesTab = true;
        
        // إذا كانت products_count == 0، نخفي تبويب المنتجات
        if (this.details?.products_count === 0) {
          this.showProductsTab = false;
        } else {
          this.showProductsTab = true;
        }
        
        // تحديد الـ selectedIndex بناءً على التاب المتاحة
        this.updateSelectedTabIndex();
        break;
        
      case 'reviews':
        // إذا كنا في تبويب المراجعات
        this.showReviewsTab = true;
        
        // تحديد ما إذا كنا نعرض المنتجات والخدمات
        this.showProductsTab = this.details?.products_count > 0;
        this.showServicesTab = this.details?.services_count > 0;
        
        // تحديد الـ selectedIndex بناءً على التاب المتاحة
        this.updateSelectedTabIndex();
        break;
    }
  }

  // دالة لتحديد الـ selectedIndex الصحيح
  updateSelectedTabIndex(): void {
    // إذا كان التاب الحالي غير متاح، نذهب إلى أول تاب متاح
    if (this.type === 'products' && !this.showProductsTab) {
      // إذا كان تبويب المنتجات غير متاح، نتحقق من الخدمات
      if (this.showServicesTab) {
        this.router.navigate(['/store', 1, this.id]);
      } else if (this.showReviewsTab) {
        this.router.navigate(['/store', 2, this.id]);
      }
    } else if (this.type === 'services' && !this.showServicesTab) {
      // إذا كان تبويب الخدمات غير متاح، نتحقق من المنتجات
      if (this.showProductsTab) {
        this.router.navigate(['/store', 0, this.id]);
      } else if (this.showReviewsTab) {
        this.router.navigate(['/store', 2, this.id]);
      }
    } else if (this.type === 'reviews' && !this.showReviewsTab) {
      // إذا كان تبويب المراجعات غير متاح، نتحقق من المنتجات أو الخدمات
      if (this.showProductsTab) {
        this.router.navigate(['/store', 0, this.id]);
      } else if (this.showServicesTab) {
        this.router.navigate(['/store', 1, this.id]);
      }
    }
  }

  isEmptyObject(obj: any) {
    return (obj && (Object.keys(obj).length != 0));
  }

  resetShowItem(event: any) {
    this.statusIndex = event.index;
    
    // تحديث الـ type بناءً على التاب المحدد
    switch(event?.tab?.textLabel) {
      case this.translate.instant('BUTTONS.PRODUCTS'):
        this.type = 'products';
        this.router.navigate(['/store', 0, this.id]);
        this.router.routeReuseStrategy.shouldReuseRoute = function () {
          return false;
        };
        break;
        
      case this.translate.instant('BUTTONS.SERVICES'):
        this.type = 'services';
        this.router.navigate(['/store', 1, this.id]);
        this.router.routeReuseStrategy.shouldReuseRoute = function () {
          return false;
        };
        break;
        
      case this.translate.instant('BUTTONS.REVIEW'):
        this.type = 'reviews';
        this.router.navigate(['/store', 2, this.id]);
        this.router.routeReuseStrategy.shouldReuseRoute = function () {
          return false;
        };
        break;
    }
    
    // تحديث رؤية التابز بعد تغيير التاب
    this.updateTabVisibility();
  }

  filterMenuToggle(event: any) {
    this.details_service.setRefreshSideCategoriesFilter({ status: true, items: this.categories });
  }

  getCategoriesFilter(event: any) {
    this.checked_categories = event.selected_categories;
    this.reciever = event.reciever;
  }

  // دالة لتحديد الـ selectedIndex الصحيح بناءً على الـ type
getTabIndex(): number {
  let index = 0;
  
  // إذا كان type == 'products' وكان التاب متاح
  if (this.type === 'products' && this.showProductsTab) {
    return 0;
  }
  
  // إذا كان type == 'services'
  if (this.type === 'services') {
    // إذا كان تبويب المنتجات متاح، يكون index = 1
    if (this.showProductsTab) {
      return 1;
    } else {
      return 0;
    }
  }
  
  // إذا كان type == 'reviews'
  if (this.type === 'reviews') {
    // نحسب الـ index بناءً على التابز المتاحة
    if (this.showProductsTab && this.showServicesTab) {
      return 2;
    } else if (this.showProductsTab || this.showServicesTab) {
      return 1;
    } else {
      return 0;
    }
  }
  
  return index;
}

  ngOnDestroy() {
    sessionStorage.removeItem('category_filter');
    this.details_service.setRefreshSideCategoriesFilter(null);
  }
}