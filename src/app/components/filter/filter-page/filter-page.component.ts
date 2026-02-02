 
import { Component, HostListener, OnInit, ViewEncapsulation, OnDestroy } from '@angular/core';
import { SideFilterComponent } from '../side-filter/side-filter.component';
import { FilterService } from '../../../services/filter.service';
import { CommonModule, ViewportScroller } from '@angular/common';
import { ProductComponent } from '../../../shared/product/product.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { TopService } from '../../../services/top.service';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { EmptyProductComponent } from '../../../shared/empty-product/empty-product.component';
import { TranslateModule } from '@ngx-translate/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { NgxSpinnerService } from 'ngx-spinner';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { timer } from 'rxjs';
import Aos from 'aos';
import { PublicService } from '../../../services/public.service';

@Component({
  selector: 'app-filter-page',
  standalone: true, 
  imports: [CommonModule, RouterModule, FormsModule, TranslateModule, SideFilterComponent, ProductComponent, PaginationModule, EmptyProductComponent, MatTabsModule, ToastrModule],
  templateUrl: './filter-page.component.html',
  styleUrl: './filter-page.component.scss',
  encapsulation: ViewEncapsulation.None
})
 
export class FilterPageComponent implements OnInit, OnDestroy {
  // المتغيرات الحالية
  statusLabel: any;
  statusIndex: any = 0;
  matTabGroup!: any;
  pageIndex: number = 1;
  public total: any = 0;
  public address: any = '';
  public sub_address: any = '';
  public address_result: any;
  public showItems: boolean = false;
  public filter_result: any = [];
  public tabValue: any = 'products';
  public values: any = [];
  public searchInputValue: any;
  public scroll_form: any = {}
  public showList!: boolean;
  public filterType: any = '';
  public showLocalSearch: boolean = false;
  managePagination: boolean = true;
  refreshSideBarTitle: boolean = false
  occasionTobBarTitle: boolean = false
  occaion_value: any;
  category_value: any;
  public shipment_type: any;
  toggle: boolean = false;
  mob_toggle_filter: boolean = false;
  hide_clear_btn: boolean = false;
  refreshing = false;
  
  public selected_values: any = []
  public send_object: any = {}
  public categories: any[] = [];
  public occasions: any[] = [];

  private destroy$ = false;

  // حماية لمنع استدعاءات متكررة أو تداخل
  private lastAppliedFilterKey: string | null = null;
  private lastRouteParamsKey: string | null = null;
  private isHandlingParams: boolean = false;

  constructor(
    private observer: BreakpointObserver,
    private filter_service: FilterService,
    private spinner: NgxSpinnerService,
    private top_service: TopService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private viewPortScroller: ViewportScroller,
    private public_service: PublicService
  ) {
    this.initializeComponent();
  }

  private initializeComponent(): void {
    this.setupBreakpointObserver();
    this.setupSubscriptions();
    this.setupRouteListener();
  }

  private setupBreakpointObserver(): void {
    this.observer.observe([Breakpoints.XSmall, Breakpoints.Small, Breakpoints.Medium, Breakpoints.Large, Breakpoints.XLarge]).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
        this.viewPortScroller.scrollToPosition([0, 0]);
        if (screenSizes.breakpoints[Breakpoints.Small] || screenSizes.breakpoints[Breakpoints.XSmall]) {
          this.mob_toggle_filter = true;
        } else if (screenSizes.breakpoints[Breakpoints.Medium] || screenSizes.breakpoints[Breakpoints.Large] || screenSizes.breakpoints[Breakpoints.XLarge]) {
          this.filter_service.setRefreshSideFilter(false);
          this.mob_toggle_filter = false;
        }
      }
    });
  }

  private setupSubscriptions(): void {
    // عنوان الصفحة
    this.filter_service.getRefreshTitle().subscribe((data: any) => {
      if (this.destroy$) return;
      
      this.address_result = data?.title;
      this.updatePageTitle(data);
    });

    // البحث العام
    this.top_service.getPublicSearchRefresh().subscribe((res) => {
      if (this.destroy$) return;
      
      this.searchInputValue = res || null;
    });
  }

  private updatePageTitle(data: any): void {
    const specialCases = ['top_seller', 'best_products', 'best_services', 'stores', 'products', 'services'];
    const resultCases = ['search_results', 'filter_result'];

    if (specialCases.includes(this.address_result)) {
      let new_title = this.address_result.split('_');
      this.address = new_title[0] + ' ' + (new_title[1] ? new_title[1] : '');
      this.sub_address = '';
    } else if (resultCases.includes(this.address_result)) {
      let new_title = this.address_result.split('_');
      this.address = new_title[0] + ' ' + (new_title[1] ? new_title[1] : '');
      this.sub_address = data?.value || '';
    } else {
      this.address = this.address_result;
      this.sub_address = data?.value || '';
    }
  }

  private setupRouteListener(): void {
    this.route.queryParams.subscribe((params: any) => {
      if (this.destroy$) return;

      // تجنب التعامل المزدوج مع نفس الـ params
      const paramsKey = JSON.stringify(params || {});
      if (this.lastRouteParamsKey === paramsKey) {
        return;
      }
      this.lastRouteParamsKey = paramsKey;

      // منع التداخل الداخلي إذا كان هناك معالجة قائمة
      if (this.isHandlingParams) return;
      this.isHandlingParams = true;

      this.managePagination = true;
      
      if (Object.keys(params).length == 0) {
        this.router.navigate((['/']));
        this.isHandlingParams = false;
        return;
      }
  
      console.log('Route params changed:', params);
      
      // تطبيق الفلتر مباشرة من الـ URL parameters (ومنع تكرار الـ API عبر مقارنة الforms)
      this.applyFilterFromUrlParams(params);

      // معالجة الـ URL parameters للفلترة (لوائح الـ UI: selected_values/send_object)
      this.handleRouteParams(params);

      // بعد الانتهاء
      this.isHandlingParams = false;
    });
  }

  private updateSideMenuForUrlParams(params: any): void {
    // إرسال تحديث للـ side menu لضمان التزامن
    const updateData = {
      type: 'url_params',
      params: params,
      send_object: this.send_object
    };
    
    this.filter_service.setSideFilterRefresh(updateData);
    console.log('Sent URL params update to side menu:', updateData);
  }

  // دالة لتحميل اسم الـ category من الـ ID
  private async loadCategoryName(categoryId: string): Promise<string> {
    return new Promise((resolve, reject) => {
      // جرب أولاً من الـ categories الموجود في الذاكرة
      if (this.categories && this.categories.length > 0) {
        const category = this.categories.find(cat => String(cat.id) == String(categoryId));
        if (category) {
          console.log('Found category in memory:', category);
          resolve(category.name);
          return;
        }
      }
      
      // إذا مش موجود، استخدم الـ service
      console.log('Loading category from service...');
      const sub = this.public_service.homeCategories.subscribe({
        next: (categories: any[]) => {
          console.log('Categories loaded from service:', categories);
          const category = categories.find(cat => String(cat.id) == String(categoryId));
          if (category) {
            console.log('Found category:', category);
            resolve(category.name);
          } else {
            console.warn('Category not found, using default name');
            resolve(`Category ${categoryId}`);
          }
          sub.unsubscribe();
        },
        error: (error) => {
          console.error('Error loading categories:', error);
          resolve(`Category ${categoryId}`);
          sub.unsubscribe();
        }
      });
    });
  }

  // دالة لتحميل اسم الـ occasion من الـ ID
  private async loadOccasionName(occasionId: string): Promise<string> {
    return new Promise((resolve, reject) => {
      if (this.occasions && this.occasions.length > 0) {
        const occasion = this.occasions.find(occ => String(occ.id) == String(occasionId));
        if (occasion) {
          console.log('Found occasion in memory:', occasion);
          resolve(occasion.name);
          return;
        }
      }
      
      console.log('Loading occasion from service...');
      const sub = this.public_service.homeOccasions.subscribe({
        next: (occasions: any[]) => {
          console.log('Occasions loaded from service:', occasions);
          const occasion = occasions.find(occ => String(occ.id) == String(occasionId));
          if (occasion) {
            console.log('Found occasion:', occasion);
            resolve(occasion.name);
          } else {
            console.warn('Occasion not found, using default name');
            resolve(`Occasion ${occasionId}`);
          }
          sub.unsubscribe();
        },
        error: (error) => {
          console.error('Error loading occasions:', error);
          resolve(`Occasion ${occasionId}`);
          sub.unsubscribe();
        }
      });
    });
  }

  private loadCategoriesAndOccasions(): void {
    // تحميل الـ categories
    this.public_service.homeCategories.subscribe({
      next: (categories: any[]) => {
        this.categories = categories;
        console.log('Loaded categories:', this.categories);
        
        // بعد تحميل الـ categories، حدث الـ selected_values إذا كان فيها categories
        this.updateSelectedValuesWithNames();
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  
    // تحميل الـ occasions
    this.public_service.homeOccasions.subscribe({
      next: (occasions: any[]) => {
        this.occasions = occasions;
        console.log('Loaded occasions:', this.occasions);
        
        // بعد تحميل الـ occasions، حدث الـ selected_values إذا كان فيها occasions
        this.updateSelectedValuesWithNames();
      },
      error: (error) => {
        console.error('Error loading occasions:', error);
      }
    });
  }
  
  // دالة لتحديث الأسماء في selected_values بعد تحميل البيانات
  private updateSelectedValuesWithNames(): void {
    if (this.selected_values.length > 0) {
      const updatedValues = this.selected_values.map((item:any) => {
        if (item.type === 'category' && this.categories.length > 0) {
          const category = this.categories.find(cat => cat.id == item.id);
          if (category && category.name !== item.name) {
            return { ...item, name: category.name };
          }
        } else if (item.type === 'occasion' && this.occasions.length > 0) {
          const occasion = this.occasions.find(occ => occ.id == item.id);
          if (occasion && occasion.name !== item.name) {
            return { ...item, name: occasion.name };
          }
        }
        return item;
      });
      
      // تحديث فقط إذا تغيرت الأسماء
      if (JSON.stringify(updatedValues) !== JSON.stringify(this.selected_values)) {
        this.selected_values = updatedValues;
        this.saveSelectedValuesToStorage();
        console.log('Updated selected_values with names:', this.selected_values);
      }
    }
  }

  // helper: espera que categories/occasions carguen (para applyFilterFromUrlParams)
  private waitForListsReady(listName: 'categories' | 'occasions', timeout = 2000): Promise<void> {
    return new Promise((resolve) => {
      const start = Date.now();
      const check = () => {
        if ((listName === 'categories' && this.categories && this.categories.length > 0) ||
            (listName === 'occasions' && this.occasions && this.occasions.length > 0) ||
            Date.now() - start > timeout) {
          resolve();
        } else {
          setTimeout(check, 100);
        }
      };
      check();
    });
  }

  private handleRouteParams(params: any): void {
    this.values = Object.values(params);
    this.values = [Number(...this.values)];

    // معالجة معاملات البحث
    this.handleSearchParams(params);

    if (Object.keys(params)[0] != 'type') {
      this.handleNonTypeParams(params);
    } else {
      this.handleTypeParams(params);
    }

    // تحميل الفلترات المحفوظة (لكن الآن loadSavedFilters يحترم وجود params)
    this.loadSavedFilters();
  }

  private handleSearchParams(params: any): void {
    if (Object.keys(params)[1] == 'search' && Object.values(params)[1]) {
      this.searchInputValue = Object.values(params)[1];
      this.top_service.setPublicSearchRefresh(this.searchInputValue);
      this.filter_service.setRefreshTitle({ title: 'search_results', value: this.searchInputValue });
    }

    if (Object.keys(params)[1] == 'key' && Object.values(params)[1]) {
      this.searchInputValue = Object.values(params)[1];
      this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });
    }
  }

  private handleNonTypeParams(params: any): void {
    const paramType = Object.keys(params)[0];

    switch (paramType) {
      case 'category':
        this.handleCategoryParams();
        break;
      case 'occasion':
        this.handleOccasionParams();
        break;
      case 'web':
        this.handleWebParams();
        break;
    }
  }

  private handleCategoryParams(): void {
    this.occasionTobBarTitle = false;
    this.refreshSideBarTitle = false;
    this.showLocalSearch = false;
    this.category_value = this.values;
    this.scroll_form = { categories_ids: this.category_value, from_web: 1, search_by_name: null };

    // لا نغير selected_values هنا — الإضافة/التعيين يتم في handleUrlParamsOnInit أو عند تغير الـ route لأول مرة (تم معالجتها)
    this.filterSellers(this.scroll_form);
  }

  private handleOccasionParams(): void {
    this.occasionTobBarTitle = true;
    this.refreshSideBarTitle = false;
    this.showLocalSearch = false;
    this.occaion_value = this.values;

    // كما أعلاه، البيانات وselected_values يتم تعيينهم عند init أو عند تغير الـ route.
    this.loadOccasionName(this.values[0]).then(occasionName => {
      this.scroll_form = { 
        occasions_ids: this.occaion_value, 
        shipment_type: this.shipment_type, 
        type: this.tabValue, 
        from_web: 1, 
        search_by_name: null 
      };
      
      console.log('Occasion loaded, filtering with:', this.scroll_form);
      this.filterProductService(this.scroll_form);
    }).catch(error => {
      console.error('Error loading occasion name:', error);
      this.scroll_form = { 
        occasions_ids: this.occaion_value, 
        shipment_type: this.shipment_type, 
        type: this.tabValue, 
        from_web: 1, 
        search_by_name: null 
      };
      this.filterProductService(this.scroll_form);
    });
  }

  // تُستدعى عند init لمعالجة الـ URL في البداية بالترتيب اللي طلبته المستخدم
  private async handleUrlParamsOnInit(params: any): Promise<void> {
    console.log('Handling URL params on init:', params);
    
    // افتراض: نعامل category/occasion كأولوية كاملة (لو وجدوا => هم الوحيدين)
    this.selected_values = [];
    this.send_object = {};
    this.hide_clear_btn = false;

    const hasCategory = !!params['category'];
    const hasOccasion = !!params['occasion'];
    const hasWeb = !!params['web'];

    if (hasCategory) {
      const categoryId = params['category'];
      await this.waitForListsReady('categories', 2000);
      const categoryName = await this.loadCategoryName(categoryId);
      const newCategory = {
        id: parseInt(categoryId),
        name: categoryName,
        type: 'category'
      };
      this.selected_values = [newCategory];
      this.send_object = { categories_ids: [newCategory] };
      this.hide_clear_btn = true;
      this.saveSelectedValuesToStorage();

      // حدث sidebar وطبق الفلتر مباشرة
      this.updateSideMenuForUrlParams(params);
      this.scroll_form = { categories_ids: [parseInt(categoryId)], from_web: 1, search_by_name: null };
      this.filterSellers(this.scroll_form);
      return;
    }

    if (hasOccasion) {
      const occasionId = params['occasion'];
      await this.waitForListsReady('occasions', 2000);
      const occasionName = await this.loadOccasionName(occasionId);
      const newOccasion = {
        id: parseInt(occasionId),
        name: occasionName,
        type: 'occasion'
      };
      this.selected_values = [newOccasion];
      this.send_object = { occasions_ids: [newOccasion] };
      this.hide_clear_btn = true;
      this.saveSelectedValuesToStorage();

      // حدث sidebar وطبق الفلتر مباشرة
      this.updateSideMenuForUrlParams(params);
      this.scroll_form = { occasions_ids: [parseInt(occasionId)], shipment_type: this.shipment_type, type: this.tabValue, from_web: 1, search_by_name: null };
      this.filterProductService(this.scroll_form);
      return;
    }

    // لو فيه web param فقط أو مع غيره (لكن لو category/occasion ماكانوش موجودين) ندمج بيانات web مع localStorage أو موجود حالياً
    if (hasWeb) {
      let storedForm: any = JSON.parse(localStorage.getItem('web') || '{}');
      if (Object.keys(storedForm).length !== 0) {
        // دمج send_object مع storedForm (storedForm تكون source of filter fields)
        this.send_object = { ...this.send_object, ...storedForm };
        // تحويلها إلى selected_values (ديفولت)
        this.selected_values = this.convertSubSelectedFormToSelectedValues(this.send_object);
        this.hide_clear_btn = this.selected_values.length > 0;
        this.saveSelectedValuesToStorage();
        // حدث sidebar وطبق الفلتر
        this.updateSideMenuForUrlParams(params);
        this.applyFormWithGuard(storedForm);
        return;
      }
    }

    // لو مافيش أي من دول، نحاول تحميل من localStorage عادي
    this.loadSelectedValuesFromStorage();
  }

  private handleWebParams(): void {
    this.showLocalSearch = true;
    this.refreshSideBarTitle = true;
    this.occasionTobBarTitle = false;
    this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });
    
    let storedForm: any = JSON.parse(localStorage.getItem('web') || '{}');

    if (Object.keys(storedForm).length != 0) {
      if (storedForm.type) {
        this.scroll_form = storedForm;
        if (storedForm.type != 'products') {
          this.scroll_form.shipment_type = null;
        }
        this.category_value = this.scroll_form.categories_ids || null;
        this.occaion_value = this.scroll_form.occasions_ids || null;
        this.filterProductService(this.scroll_form);
      } else {
        this.scroll_form = storedForm;
        this.filterSellers(storedForm);
      }
    }
  }

  private handleTypeParams(params: any): void {
    this.showLocalSearch = false;
    const typeValue = Object.values(params)[0];

    if (!this.searchInputValue) {
      this.filter_service.setRefreshTitle({ title: typeValue, value: null });
    }

    switch (typeValue) {
      case 'top_seller':
      case 'stores':
        this.handleStoresType();
        break;
      case 'best_products':
      case 'products':
        this.handleProductsType();
        break;
      case 'best_services':
      case 'services':
        this.handleServicesType();
        break;
    }
  }

  private handleStoresType(): void {
    this.occasionTobBarTitle = false;
    this.refreshSideBarTitle = false;
    this.scroll_form = { from_web: 1, search_by_name: this.searchInputValue ? this.searchInputValue : null };
    this.filterSellers(this.scroll_form);
  }

  private handleProductsType(): void {
    this.occasionTobBarTitle = false;
    this.refreshSideBarTitle = false;
    this.tabValue = 'products';
    this.scroll_form = { 
      type: 'products', 
      from_web: 1, 
      shipment_type: this.shipment_type, 
      search_by_name: this.searchInputValue ? this.searchInputValue : null 
    };
    this.filterProductService(this.scroll_form);
  }

  private handleServicesType(): void {
    this.occasionTobBarTitle = false;
    this.refreshSideBarTitle = false;
    this.tabValue = 'services';
    this.scroll_form = { 
      type: 'services', 
      from_web: 1, 
      search_by_name: this.searchInputValue ? this.searchInputValue : null 
    };
    this.filterProductService(this.scroll_form);
  }

  private loadSavedFilters(): void {
    // تحميل الفلترات المحفوظة وتحديث الواجهة
    // لاحظ: loadSelectedValuesFromStorage يحترم وجود params حالياً
    this.loadSelectedValuesFromStorage();
    
    let SubSelectedForm: any = JSON.parse(localStorage.getItem('SubSelectedForm') || '{}');
    if (Object.keys(SubSelectedForm).length > 0) {
      this.filter_result = [];
      this.showSubFilter(SubSelectedForm);
    }
  }

  @HostListener('window:popstate', ['$event'])
  onPopState(event: Event) {
    timer(50).subscribe(() => {
      this.router.navigate(['/'], { replaceUrl: true });
    });
  }

  ngOnInit(): void {
    Aos.init();
    
    // تحميل الـ categories و occasions أولاً
    this.loadCategoriesAndOccasions();
    
    // ثم معالجة الـ URL params الأولى (init) مع احترام الـ categories/occasions المحملة
    setTimeout(async () => {
      // loadSelectedValuesFromStorage سيتم استدعاؤها داخل handleUrlParamsOnInit إذا احتاج الأمر
      const initialParams = this.route.snapshot.queryParams;
      await this.handleUrlParamsOnInit(initialParams);
      // لو لم تطبق أي فلتر من URL، نحمل المحفوظ
      if (!initialParams['category'] && !initialParams['occasion'] && !initialParams['web']) {
        this.loadSelectedValuesFromStorage();
      }
    }, 300); // وقت قصير يسمح للاشتراكات بالاشتغال
  }

  private applyFilterFromUrlParams(params: any): void {
    console.log('Applying filter from URL params:', params);
    
    // نريد تجنّب إعادة استدعاء نفس الـ API إذا تم تطبيق نفس الـ form سابقًا
    // سنبني الـ form ثم نمرره إلى applyFormWithGuard
    const applyIfReady = async () => {
      if (params['occasion']) {
        const occasionId = params['occasion'];
        await this.waitForListsReady('occasions', 2000);
        const form = { 
          occasions_ids: [parseInt(occasionId)], 
          shipment_type: this.shipment_type, 
          type: this.tabValue, 
          from_web: 1, 
          search_by_name: null 
        };
        this.applyFormWithGuard(form);
      }
      
      if (params['category']) {
        const categoryId = params['category'];
        await this.waitForListsReady('categories', 2000);
        const form = { 
          categories_ids: [parseInt(categoryId)], 
          from_web: 1, 
          search_by_name: null 
        };
        this.applyFormWithGuard(form);
      }

      // لو فيه web param نفترض الباقي يطبق من stored web أو سيتم معالجته في handleWebParams
      if (params['web']) {
        // leave to handleWebParams to call filterProductService/filterSellers as needed
        this.handleWebParams();
      }
    };

    applyIfReady().catch(err => console.error('Error in applyFilterFromUrlParams:', err));
  }

  // guard لمنع استدعاءات API مكررة: يقارن JSON.stringify للـ form مع آخر طلب تم تطبيقه
  private applyFormWithGuard(form: any): void {
    try {
      const key = JSON.stringify(form || {});
      if (this.lastAppliedFilterKey && this.lastAppliedFilterKey === key) {
        console.log('Skipping duplicate filter request (same form):', form);
        return;
      }
      this.lastAppliedFilterKey = key;

      if (form.type) {
        this.filterProductService(form);
      } else {
        this.filterSellers(form);
      }
    } catch (err) {
      console.error('Error in applyFormWithGuard:', err);
    }
  }
 
  // حفظ selected_values في localStorage
  private saveSelectedValuesToStorage(): void {
    const dataToSave = {
      selected_values: this.selected_values,
      send_object: this.send_object,
      hide_clear_btn: this.hide_clear_btn,
      timestamp: new Date().getTime()
    };
    localStorage.setItem('filterState', JSON.stringify(dataToSave));
    console.log('Saved to storage:', dataToSave);
  }

  // تحميل selected_values من localStorage
  private loadSelectedValuesFromStorage(): void {
    try {
      const savedData = localStorage.getItem('filterState');
      const currentParams = this.route.snapshot.queryParams;
      
      console.log('Current URL params:', currentParams);
      console.log('Stored data:', savedData);

      // إذا كان في URL parameters (category/occasion/web) فلا نحمل المخزن القديم الذي قد يتضارب
      // ولكن لو الوحيد هو web فنسمح بالدمج (handled في handleUrlParamsOnInit/handleWebParams)
      if (Object.keys(currentParams).length > 0) {
        console.log('URL has parameters, will sync with URL instead of blindly loading stored values');
        // لو الparams لا تتضمن category/occasion و لا web، نترك التحميل للاستدعاءات السابقة
        if (!currentParams['web'] && !currentParams['category'] && !currentParams['occasion']) {
          this.selected_values = [];
          this.send_object = {};
          this.hide_clear_btn = false;
        }
        // لو web موجود فالدمج مع stored web سيتم في handleWebParams/handleUrlParamsOnInit
        return;
      }
      
      // فقط إذا مافيش URL parameters، نحمل البيانات المحفوظة
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        
        // تحقق من أن البيانات ليست فارغة
        if (parsedData.selected_values && parsedData.selected_values.length > 0) {
          this.selected_values = this.dedupeSelectedValues(parsedData.selected_values);
          this.send_object = parsedData.send_object || {};
          this.hide_clear_btn = parsedData.hide_clear_btn || false;
          
          console.log('Loaded stored values:', {
            selected_values: this.selected_values,
            send_object: this.send_object,
            hide_clear_btn: this.hide_clear_btn
          });
        }
      }
    } catch (error) {
      console.error('Error loading filter state:', error);
      this.selected_values = [];
      this.send_object = {};
      this.hide_clear_btn = false;
    }
  }

  // دالة لموازنة وتفريغ SubSelectedForm إلى selected_values
  private convertSubSelectedFormToSelectedValues(subSelectedForm: any): any[] {
    const selectedValues: any[] = [];
    
    if (!subSelectedForm || typeof subSelectedForm !== 'object') {
      return selectedValues;
    }
    
    console.log('Converting SubSelectedForm to selected_values:', subSelectedForm);
    
    // معالجة categories_ids
    if (subSelectedForm.categories_ids && Array.isArray(subSelectedForm.categories_ids)) {
      subSelectedForm.categories_ids.forEach((category: any) => {
        if (category && typeof category === 'object') {
          selectedValues.push({
            id: category.id,
            name: category.name,
            type: 'category'
          });
        } else if (category) {
          selectedValues.push({
            id: category,
            name: category,
            type: 'category'
          });
        }
      });
    }
    
    // معالجة occasions_ids
    if (subSelectedForm.occasions_ids && Array.isArray(subSelectedForm.occasions_ids)) {
      subSelectedForm.occasions_ids.forEach((occasion: any) => {
        if (occasion && typeof occasion === 'object') {
          selectedValues.push({
            id: occasion.id,
            name: occasion.name,
            type: 'occasion'
          });
        } else if (occasion) {
          selectedValues.push({
            id: occasion,
            name: occasion,
            type: 'occasion'
          });
        }
      });
    }
    
    // معالجة ratings
    if (subSelectedForm.ratings && Array.isArray(subSelectedForm.ratings)) {
      subSelectedForm.ratings.forEach((rating: any) => {
        if (rating && typeof rating === 'object') {
          selectedValues.push({
            id: rating.id,
            value: rating.value,
            rate: rating.rate,
            type: 'rating'
          });
        } else if (rating) {
          selectedValues.push({
            id: rating,
            value: rating,
            type: 'rating'
          });
        }
      });
    }
    
    // معالجة shipment_type
    if (subSelectedForm.shipment_type && subSelectedForm.shipment_type !== 'all') {
      selectedValues.push({
        value: subSelectedForm.shipment_type,
        type: 'shipment'
      });
    }
    
    const deduped = this.dedupeSelectedValues(selectedValues);
    console.log('Final selectedValues:', deduped);
    return deduped;
  }

  // دالة لإزالة التكرار في selected_values
  private dedupeSelectedValues(values: any[]): any[] {
    const map = new Map<string, any>();
    values.forEach(v => {
      if (!v) return;
      if (v.type === 'category' || v.type === 'occasion' || v.type === 'rating') {
        const key = `${v.type}_${v.id}`;
        if (!map.has(key)) map.set(key, v);
      } else if (v.type === 'shipment') {
        const key = `shipment_${v.value}`;
        if (!map.has(key)) map.set(key, v);
      } else {
        // fallback by JSON
        const key = `${v.type || 'unknown'}_${v.id || v.value || JSON.stringify(v)}`;
        if (!map.has(key)) map.set(key, v);
      }
    });
    return Array.from(map.values());
  }

  filterSellers(form: any) {
    if (this.destroy$) return;
    
    this.managePagination = false;
    this.filterType = 'seller';
    this.showList = true;
    this.spinner.show();
    
    // حماية ضد طلب مكرر
    const key = JSON.stringify(form || {});
    if (this.lastAppliedFilterKey && this.lastAppliedFilterKey === key) {
      console.log('Skipped filterSellers duplicate request');
      this.spinner.hide();
      this.showList = false;
      return;
    }
    this.lastAppliedFilterKey = key;

    this.filter_service.filterTopSeller(form).subscribe(
      (res: any) => {
        this.showList = false;
        this.spinner.hide();
        
        if (res?.status) {
          if (res.data.providers) {
            this.filter_result = res?.data?.providers['data'];
            this.total = res?.data?.providers?.total;
            if (!this.refreshSideBarTitle) {
              this.filter_service.setRefreshTitle({ title: 'category', value: res?.data?.category_name });
            } else {
              this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });
            }
          } else {
            this.total = res?.data?.total;
            this.filter_result = res?.data['data'];
          }
        }
      },
      (err: any) => {
        this.spinner.hide();
        this.showList = false;
        this.toastr.error(err.error.errors[0], 'Error', { timeOut: 2000, positionClass: 'toast-bottom-right' });
      }
    );
  }

  filterProductService(form: any) {
    if (this.destroy$) return;
    
    this.managePagination = false;
    this.filterType = this.address_result;
    this.showList = true;
    
    if (form.shipment_type == 'all') {
      delete form['shipment_type'];
    }

    // حماية ضد طلب مكرر
    const key = JSON.stringify(form || {});
    if (this.lastAppliedFilterKey && this.lastAppliedFilterKey === key) {
      console.log('Skipped filterProductService duplicate request');
      this.showList = false;
      return;
    }
    this.lastAppliedFilterKey = key;
    
    this.spinner.show();
    this.filter_service.filterTopProductService(form).subscribe(
      (res: any) => {
        this.spinner.hide();
        this.showList = false;
        
        if (res?.status) {
          switch (form?.type) {
            case 'products':
              this.total = res?.data?.products?.total;
              this.filter_result = res?.data?.products['data'];
              break;
            case 'services':
              this.total = res?.data?.services?.total;
              this.filter_result = res?.data?.services['data'];
              break;
          }

          if (!this.refreshSideBarTitle && this.occasionTobBarTitle) {
            this.filter_service.setRefreshTitle({ title: 'occasion', value: res?.data?.occasion_name });
          } else if (this.refreshSideBarTitle && !this.occasionTobBarTitle) {
            this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });
          }
        }
      },
      (err: any) => {
        this.showList = false;
        this.spinner.hide();
        this.toastr.error(err?.error?.errors[0], 'Error', { timeOut: 2000, positionClass: 'toast-bottom-right' });
      }
    );
  }

  onPaginateChange(event: any) {
    this.viewPortScroller.scrollToPosition([0, 0]);
    this.pageIndex = event.page;
    this.scroll_form.page = this.pageIndex;

    if (this.scroll_form?.type && this.managePagination == false) {
      this.filterProductService(this.scroll_form);
    } else if (!this.scroll_form?.type && this.managePagination == false) {
      this.filterSellers(this.scroll_form);
    }
  }

  localSearchValue(value: any) {
    if (value) {
      this.router.navigate(['/filter'], { queryParams: { 'web': (10 * Math.random()).toFixed(), 'key': value } });
    } else {
      this.router.navigate(['/filter'], { queryParams: { 'web': (10 * Math.random()).toFixed() } });
    }
  }

  filterMenuToggle(event: any) {
    this.toggle = true;
    this.filter_service.setRefreshSideFilter(true);
  }

  // دالة لإرسال تحديث للـ side menu عند حذف عنصر
  private updateSideMenuAfterRemoval(removedItem: any): void {
    // إنشاء كائن تحديث يحتوي على المعلومات المطلوبة
    const updateData = { 
      type: 'removal',
      item: removedItem,
      send_object: this.send_object 
    };
    
    // إرسال التحديث للـ side menu
    this.filter_service.setSideFilterRefresh(updateData);
    
    console.log('Sent removal update to side menu:', updateData);
  }

  showSubFilter(event: any) {
    console.log('Received filter data:', event);
    
    this.send_object = event;
    
    // تحويل البيانات بشكل صحيح
    this.selected_values = this.convertSubSelectedFormToSelectedValues(event);
    
    console.log('Converted selected_values:', this.selected_values);
  
    // تحديث حالة الزر
    this.hide_clear_btn = this.selected_values.length > 0 && 
                         this.selected_values[0] !== 'all' && 
                         this.selected_values[0] !== null;
  
    // حفظ الحالة
    this.saveSelectedValuesToStorage();
  
    if (this.selected_values.length == 0 && this.mob_toggle_filter == true) {
      this.resetForm();
    }
  }
  
  // removeItems(item: any) {
  //   console.log('Removing item:', item);
  //   console.log('Before removal - send_object:', this.send_object);
  
  //   let form: any = JSON.parse(localStorage.getItem('web') || '{}');
    
  //   // إنشاء كائن محدث بدون العنصر المراد إزالته
  //   const updatedData: any = { ...this.send_object };
    
  //   // إزالة العنصر بناء على نوعه
  //   switch(item.type) {
  //     case 'category':
  //       if (updatedData.categories_ids) {
  //         updatedData.categories_ids = updatedData.categories_ids.filter((cat: any) => 
  //           (cat.id || cat) !== item.id
  //         );
  //         if (updatedData.categories_ids.length === 0) {
  //           delete updatedData.categories_ids;
  //         }
  //       }
  //       break;
        
  //     case 'occasion':
  //       if (updatedData.occasions_ids) {
  //         updatedData.occasions_ids = updatedData.occasions_ids.filter((occ: any) => 
  //           (occ.id || occ) !== item.id
  //         );
  //         if (updatedData.occasions_ids.length === 0) {
  //           delete updatedData.occasions_ids;
  //         }
  //       }
  //       break;
        
  //     case 'rating':
  //       if (updatedData.ratings) {
  //         updatedData.ratings = updatedData.ratings.filter((rating: any) => 
  //           (rating.id || rating) !== item.id
  //         );
  //         if (updatedData.ratings.length === 0) {
  //           delete updatedData.ratings;
  //         }
  //       }
  //       break;
        
  //     case 'shipment':
  //       updatedData.shipment_type = 'all';
  //       if (updatedData.shipment_type === 'all') {
  //         delete updatedData.shipment_type;
  //       }
  //       break;
  //   }
  
  //   this.send_object = updatedData;
  //   this.selected_values = this.convertSubSelectedFormToSelectedValues(this.send_object);
  
  //   console.log('After removal - send_object:', this.send_object);
  //   console.log('After removal - selected_values:', this.selected_values);
  
  //   // تحديث حالة الزر
  //   this.hide_clear_btn = this.selected_values.length > 0 && 
  //                        this.selected_values[0] !== 'all' && 
  //                        this.selected_values[0] !== null;
  
  //   // حفظ الحالة المحدثة
  //   this.saveSelectedValuesToStorage();
  
  //   // حفظ البيانات في localStorage
  //   localStorage.setItem('SubSelectedForm', JSON.stringify(this.send_object));
    
  //   // إرسال تحديث للـ side menu لإلغاء تحديد الـ checkbox
  //   this.updateSideMenuAfterRemoval(item);
  
  //   // تحديث نموذج الفلترة الرئيسي
  //   this.updateFilterForm(form);
    
  //   // التحقق إذا كان هذا العنصر هو الأخير في القائمة كلها
  //   const isLastItemInAllList = this.selected_values.length === 0;
    
  //   // تطبيق المنطق الجديد فقط إذا كان آخر عنصر في القائمة كلها
  //   if (isLastItemInAllList) {
  //     if (item.type === 'occasion') {
  //       // تأكد من أن الـ form يحتوي على type = 'products'
  //       form.type = 'products';
  //       console.log('Last item removed (occasion), setting type to products in form');
  //     } else if (item.type === 'category') {
  //       // إزالة الـ type من الـ form إذا كان موجوداً
  //       if (form.type) {
  //         delete form.type;
  //         console.log('Last item removed (category), removing type from form');
  //       }
  //     }
  //   } else {
  //     // المنطق القديم - الحفاظ على الـ type كما هو
  //     console.log('Not the last item, keeping existing type in form:', form.type);
  //   }
  
  //   // حفظ النموذج المحدث في localStorage
  //   localStorage.setItem('web', JSON.stringify(form));
  
  //   // تطبيق الفلترة
  //   this.applyFilter(form);
  // }

  removeItems(item: any) {
    console.log('Removing item:', item);
    console.log('Before removal - send_object:', this.send_object);
  
    let form: any = JSON.parse(localStorage.getItem('web') || '{}');
    
    // إنشاء كائن محدث بدون العنصر المراد إزالته
    const updatedData: any = { ...this.send_object };
    
    // إزالة العنصر بناء على نوعه
    switch(item.type) {
      case 'category':
        if (updatedData.categories_ids) {
          updatedData.categories_ids = updatedData.categories_ids.filter((cat: any) => 
            (cat.id || cat) !== item.id
          );
          if (updatedData.categories_ids.length === 0) {
            delete updatedData.categories_ids;
          }
        }
        break;
        
      case 'occasion':
        if (updatedData.occasions_ids) {
          updatedData.occasions_ids = updatedData.occasions_ids.filter((occ: any) => 
            (occ.id || occ) !== item.id
          );
          if (updatedData.occasions_ids.length === 0) {
            delete updatedData.occasions_ids;
          }
        }
        break;
        
      case 'rating':
        if (updatedData.ratings) {
          updatedData.ratings = updatedData.ratings.filter((rating: any) => 
            (rating.id || rating) !== item.id
          );
          if (updatedData.ratings.length === 0) {
            delete updatedData.ratings;
          }
        }
        break;
        
      case 'shipment':
        updatedData.shipment_type = 'all';
        if (updatedData.shipment_type === 'all') {
          delete updatedData.shipment_type;
        }
        break;
    }
  
    this.send_object = updatedData;
    this.selected_values = this.convertSubSelectedFormToSelectedValues(this.send_object);
  
    console.log('After removal - send_object:', this.send_object);
    console.log('After removal - selected_values:', this.selected_values);
  
    // تحديث حالة الزر
    this.hide_clear_btn = this.selected_values.length > 0 && 
                         this.selected_values[0] !== 'all' && 
                         this.selected_values[0] !== null;
  
    // حفظ الحالة المحدثة
    this.saveSelectedValuesToStorage();
  
    // حفظ البيانات في localStorage
    localStorage.setItem('SubSelectedForm', JSON.stringify(this.send_object));
    
    // إرسال تحديث للـ side menu لإلغاء تحديد الـ checkbox
    this.updateSideMenuAfterRemoval(item);
  
    // تحديث نموذج الفلترة الرئيسي
    this.updateFilterForm(form);
    
    // التحقق إذا كان هذا العنصر هو الأخير في القائمة كلها
    const isLastItemInAllList = this.selected_values.length === 0;
    
    // تطبيق المنطق الجديد فقط إذا كان آخر عنصر في القائمة كلها
    if (isLastItemInAllList) {
      // منطق الـ type يبقى كما هو
      if (item.type === 'occasion') {
        // تأكد من أن الـ form يحتوي على type = 'products'
        form.type = 'products';
        console.log('Last item removed (occasion), setting type to products in form');
      } else if (item.type === 'category') {
        // إزالة الـ type من الـ form إذا كان موجوداً
        if (form.type) {
          delete form.type;
          console.log('Last item removed (category), removing type from form');
        }
      }
      
      // تغيير الـ URL إلى web فقط مع رقم عشوائي (بدون أي query params أخرى)
      const randomNum = Math.floor(Math.random() * 100) + 1;
      this.router.navigate(['/filter'], { 
        queryParams: { 'web': randomNum }
        // لا نستخدم queryParamsHandling هنا حتى يكون web فقط
      });
      console.log('Last item in all list removed, changing route to ONLY web:', randomNum);
      
    } else {
      // المنطق القديم - الحفاظ على الـ type كما هو
      console.log('Not the last item, keeping existing type in form:', form.type);
      
      // في الحالات الأخرى، نغير الـ route لـ web مع الحفاظ على الـ query params الحالية
      if (Object.keys(form).length > 0) {
        const randomNum = Math.floor(Math.random() * 100) + 1;
        this.router.navigate(['/filter'], { 
          queryParams: { 'web': randomNum },
          queryParamsHandling: 'merge' // نحافظ على باقي الـ query params
        });
        console.log('Form has data, changing route to web (keeping other params):', randomNum);
      }
    }
  
    // حفظ النموذج المحدث في localStorage
    localStorage.setItem('web', JSON.stringify(form));
  
    // تطبيق الفلترة
    this.applyFilter(form);
  }
  
  resetForm() {
    this.hide_clear_btn = false;
    this.selected_values = [];
    this.send_object = {};
  
    // مسح البيانات المحفوظة
    localStorage.removeItem('filterState');
    localStorage.removeItem('SubSelectedForm');
  
    // إعلام الـ side menu بالمسح
    this.filter_service.setSideFilterRefresh({});
  
    let storedWeb: any = localStorage.getItem('web');
   
    if (storedWeb) {
      let storedForm = JSON.parse(storedWeb);
      if (storedForm?.type) {
        // ابقى في نفس الصفحة بدلاً من الذهاب للـ home
        this.router.navigate(['/filter'], { queryParams: { type: storedForm?.type } });
        localStorage.removeItem('web');
      } 
      else {
     
        // ابقى في صفحة الفلترة
        this.router.navigate(['/filter'], { queryParams: { type: 'stores' } });
        localStorage.removeItem('web');
      }
    } else {
      const currentParams = this.route.snapshot.queryParams;
      // إذا كان في URL parameters، ابقى في نفس الصفحة
      if (Object.keys(currentParams).length > 0) {
        // بدلاً من الذهاب للـ home، ابقى مع نفس الـ type
        const currentType = currentParams['type'] || 'products';
        this.router.navigate(['/filter'], { queryParams: { type: currentType } });
      } else {
        switch (this.address_result) {
          case 'category':
            this.router.navigate(['/filter'], { queryParams: { 'type': 'stores' } });
            break;
          case 'occasion':
            this.router.navigate(['/filter'], { queryParams: { 'type': 'products' } });
            break;
          default:
            // افتراضي ابقى في صفحة المنتجات
            this.router.navigate(['/filter'], { queryParams: { 'type': 'products' } });
        }
      }
    }
  
    this.top_service.setPublicSearchRefresh(null);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
  // دالة لتحديث نموذج الفلترة
  private updateFilterForm(form: any): void {
    // تحديث categories_ids
    if (this.send_object?.categories_ids) {
      form.categories_ids = this.send_object.categories_ids.map((cat: any) => cat.id || cat);
    } else {
      delete form.categories_ids;
    }
    
    // تحديث occasions_ids
    if (this.send_object?.occasions_ids) {
      form.occasions_ids = this.send_object.occasions_ids.map((occ: any) => occ.id || occ);
    } else {
      delete form.occasions_ids;
    }
    
    // تحديث ratings
    if (this.send_object?.ratings) {
      form.ratings = this.send_object.ratings.map((rating: any) => rating.id || rating);
    } else {
      delete form.ratings;
    }
    
    // تحديث shipment_type
    form.shipment_type = this.send_object?.shipment_type || 'all';
    
    console.log('Updated form:', form);
  }

  // دالة لتطبيق الفلترة
  private applyFilter(form: any): void {
    if (Object.keys(form).length > 0) {
      console.log('Applying filter with form:', form);
      
      if (form.type) {
        this.filterProductService(form);
      } else {
        this.filterSellers(form);
      }
    } else {
      console.log('Form is empty, skipping filter application');
    }
  }

  ngOnDestroy() {
    this.destroy$ = true;
    this.top_service.setPublicSearchRefresh(null)
  }
}
