import { Component, EventEmitter, OnInit, Output, ViewEncapsulation, OnDestroy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { debounceTime, map, merge, Subject, switchMap, timer } from 'rxjs';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AccordionRotateImageDirective } from '../../../directives/accordion-rotate-image';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../../services/public.service';
import { FilterService } from '../../../services/filter.service';
import { TopService } from '../../../services/top.service';
import { TranslateModule } from '@ngx-translate/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'side-filter',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, AccordionModule, TranslateModule, FormsModule, ReactiveFormsModule, AccordionRotateImageDirective, RouterModule],
  templateUrl: './side-filter.component.html',
  styleUrl: './side-filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class SideFilterComponent implements OnInit, OnDestroy {
  @Output() filterDateEvent = new EventEmitter<any>();
  
  toggleShowOccasion: boolean = true;
  toggleShowCategory: boolean = true;
  public form!: FormGroup;
 
  public categories: any = [];
  public occasions: any = [];
  public rates: any = [{id: 1, value: '1/5', rate: 1}, {id: 2, value: '2/5', rate: 2}, {id: 3, value: '3/5', rate: 3}, {id: 4, value: '4/5', rate: 4}, {id: 5, value: '5/5', rate: 5}];
  public rolecategories: any = [];
  public roleoccasions: any = [];
  public rolerates: any = [];
  public values: any = [];
  public type_field: any = '';
  public searchInputValue: any;
  public searchSelection: any;
  public tabValue: any = 'products';
  public cats: any[] = [];
  public occa: any[] = [];
  public rate: any[] = [];
  public shipment_type: any;
  public tab: any;
  mob_toggle_filter: boolean = false;

  private changeSubject = new Subject<boolean>();
  private priceChangeSubject = new Subject<boolean>();
  private destroy$ = false;

  subSelectedForm: any = [];
  sendForm: any = {};
  selectedCategoriesId: any = [];
  selectedOccasionsId: any = [];
  selectedRatingsId: any = [];

  constructor(
    private observer: BreakpointObserver,
    private public_service: PublicService,
    private filter_service: FilterService,
    private top_service: TopService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initializeForm();
    this.setupObservables();
    this.setupRouteListener();
  }

  private initializeForm(): void {
    this.rate = this.rates.map((control: any) => this.formBuilder.control(false));
     
    this.form = this.formBuilder.group({ 
      price_from: [null, Validators.required],
      price_to: [null, Validators.required],
      is_promoted: [null, Validators.required],
      shipment_type: ['all', Validators.required],
      categories_ids: this.formBuilder.array(this.cats), 
      occasions_ids: this.formBuilder.array(this.occa), 
      ratings: this.formBuilder.array(this.rate),
    });
  }

  private setupObservables(): void {
    this.setupBreakpointObserver();
    this.setupLanguageObserver();
    this.setupSearchObserver();
    this.setupTopFilterObserver();
    this.setupSideFilterObserver();
    this.setupRefreshSideFilterObserver();
  }

  private setupBreakpointObserver(): void {
    this.observer.observe([Breakpoints.XSmall, Breakpoints.Small]).subscribe((screenSizes: any) => {
      if (screenSizes.matches) {
        if (screenSizes.breakpoints[Breakpoints.Small] || screenSizes.breakpoints[Breakpoints.XSmall]) {
          this.mob_toggle_filter = true;
        } else {
          this.mob_toggle_filter = false;
        }
      }
    });
  }

  private setupLanguageObserver(): void {
    this.public_service.getLanguage().subscribe((lang: any) => { 
      if (lang && !this.destroy$) {
        this.Categories().clear();
        this.Occasions().clear();
      }
    });
  }

  private setupSearchObserver(): void {
    this.top_service.getPublicSearchRefresh().subscribe((res) => {
      if (this.destroy$) return;
      
      this.searchInputValue = res || '';
    });
  }

  private setupTopFilterObserver(): void {
    this.top_service.getTopFilterRefresh().subscribe((res: any) => {
      if (this.destroy$) return;

      switch(res?.title) {
        case "category": {
          this.rolecategories = res?.value || [];
          this.roleoccasions = [];
          this.form.controls['occasions_ids'].reset();
          break; 
        };
        case "occasion": {
          this.roleoccasions = res?.value || [];
          this.rolecategories = [];
          this.form.controls['categories_ids'].reset();
          break;
        }
        default: {
          this.rolecategories = [];
          this.roleoccasions = [];
          this.form.controls['categories_ids'].reset();
          this.form.controls['occasions_ids'].reset();
          break;
        }
      }
      this.patchValues();
    });
  }

  private setupSideFilterObserver(): void {
    this.filter_service.getSideFilterRefresh().subscribe((res: any) => {
      if (this.destroy$) return;
  
      console.log('Received side filter update:', res);
  
      if (res && Object.keys(res).length === 0) {
        // إذا كانت البيانات فارغة، امسح الفورم
        this.resetForm();
      } else if (res && res.type === 'removal') {
        // إذا كان تحديث حذف عنصر
        this.handleItemRemoval(res);
      } else if (res && res.type === 'url_params') {
        // إذا كان تحديث من URL parameters
        this.handleUrlParamsUpdate(res);
      } else if (res) {
        this.updateFormFromSideFilter(res);
      }
    });
  }
  private handleUrlParamsUpdate(urlParamsData: any): void {
    const params = urlParamsData.params;
    const updatedSendObject = urlParamsData.send_object;
    
    console.log('Handling URL params update:', params);
    console.log('Updated send object:', updatedSendObject);
  
    // تحديث القيم المحددة بناءً على الـ URL parameters
    if (params['category']) {
      const categoryId = params['category'];
      if (updatedSendObject.categories_ids) {
        this.rolecategories = updatedSendObject.categories_ids.map((cat: any) => cat.id);
      } else {
        this.rolecategories = [categoryId];
      }
    }
    
    if (params['occasion']) {
      const occasionId = params['occasion'];
      if (updatedSendObject.occasions_ids) {
        this.roleoccasions = updatedSendObject.occasions_ids.map((occ: any) => occ.id);
      } else {
        this.roleoccasions = [occasionId];
      }
    }
  
    // تحديث الفورم مع القيم الجديدة
    this.patchValues();
    
    console.log('After URL params update - rolecategories:', this.rolecategories);
    console.log('After URL params update - roleoccasions:', this.roleoccasions);
  }
  // أضف هذه الدالة الجديدة لمعالجة حذف العناصر
  private handleItemRemoval(removalData: any): void {
    const removedItem = removalData.item;
    const updatedSendObject = removalData.send_object;
    
    console.log('Handling item removal:', removedItem);
    console.log('Updated send object:', updatedSendObject);
  
    // تحديث القيم المحددة بناءً على العنصر المحذوف
    switch(removedItem.type) {
      case 'category':
        if (updatedSendObject.categories_ids) {
          this.rolecategories = updatedSendObject.categories_ids.map((cat: any) => cat.id);
        } else {
          this.rolecategories = [];
        }
        break;
        
      case 'occasion':
        if (updatedSendObject.occasions_ids) {
          this.roleoccasions = updatedSendObject.occasions_ids.map((occ: any) => occ.id);
        } else {
          this.roleoccasions = [];
        }
        break;
        
      case 'rating':
        if (updatedSendObject.ratings) {
          this.rolerates = updatedSendObject.ratings.map((rating: any) => rating.id);
        } else {
          this.rolerates = [];
        }
        break;
        
      case 'shipment':
        this.form.patchValue({
          shipment_type: 'all'
        });
        break;
    }
  
    // تحديث الفورم مع القيم الجديدة
    this.patchValues();
    
    console.log('After removal - rolecategories:', this.rolecategories);
    console.log('After removal - roleoccasions:', this.roleoccasions);
    console.log('After removal - rolerates:', this.rolerates);
  }
  
  // وأضف هذه الدالة لمسح الفورم
  resetForm(): void {
    this.form.reset();
    this.rolecategories = [];
    this.roleoccasions = [];
    this.rolerates = [];
    
    this.form.patchValue({
      is_promoted: null,
      shipment_type: 'all'
    });
  
    // إعادة تعيين الـ checkboxes
    this.patchValues();
  }

  private setupRefreshSideFilterObserver(): void {
    this.filter_service.getRefreshSideFilter().subscribe((res: any) => {
      if (this.destroy$) return;

      if (res == null) {
        this.resetForm();
      }
    });
  }

  private updateFormFromSideFilter(res: any): void {
    let new_web_form = JSON.parse(localStorage.getItem('web') || '{}');

    Object.entries(res).forEach(([key, value]: any) => {
      switch(key) {
        case 'categories_ids': {
          this.form.controls['categories_ids'].reset();
          this.rolecategories = value.map((res: any) => res.id);
          break;
        }
        case 'occasions_ids': {
          this.form.controls['occasions_ids'].reset();
          this.roleoccasions = value.map((res: any) => res.id);
          break;
        }
        case 'ratings': {
          this.form.controls['ratings'].reset();
          this.rolerates = value.map((res: any) => res.value || res.id);
          break;
        }
        case 'shipment_type': {
          if (value && value !== 'all') {
            this.form.patchValue({
              shipment_type: value
            });
          } else {
            this.form.patchValue({
              shipment_type: 'all'
            });
          }
          new_web_form.shipment_type = this.form.value.shipment_type;
          break;
        }
      }
    });

    this.updateWebForm(new_web_form);
    this.patchValues();
    this.filterDateEvent.emit(res);
  }

  private updateWebForm(new_web_form: any): void {
    if (Object.keys(new_web_form).length !== 0) {
      new_web_form.categories_ids = this.rolecategories;
      new_web_form.occasions_ids = this.roleoccasions;
      new_web_form.ratings = this.rolerates;
      new_web_form.shipment_type = this.form.value.shipment_type;

      localStorage.setItem('web', JSON.stringify(new_web_form));
    }
  }

  private setupRouteListener(): void {
    this.route.queryParams.subscribe((params: any) => {
      if (this.destroy$) return;

      this.values = Object.values(params);
      this.values = [Number(...this.values)];

      if (Object.keys(params)[0] !== 'type') {
        this.handleNonTypeParams(params);
      } else {
        this.handleTypeParams(params);
      }
    });
  }

  private handleNonTypeParams(params: any): void {
    const paramType = Object.keys(params)[0];

    switch(paramType) {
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
    this.form.controls['categories_ids'].reset();
    this.form.controls['ratings'].reset();
    this.rolecategories = [];
    this.rolerates = [];
    this.searchSelection = null;
    this.type_field = 'category';
    
    this.rolecategories = this.values;
    this.form.patchValue({
      price_from: null,
      price_to: null,
    });
    this.patchValues();
  }

  private handleOccasionParams(): void {
    this.searchSelection = null;
    this.form.controls['occasions_ids'].reset();
    this.form.controls['ratings'].reset();
    this.roleoccasions = [];
    this.rolerates = [];
    this.type_field = 'occasion';
    
    // استخدام القيم من الـ URL مباشرة
    this.roleoccasions = this.values;
    
    this.form.patchValue({
      is_promoted: null,
      shipment_type: 'all'
    });
    
    // تأكد من تحديث الواجهة مباشرة
    this.patchValues();
    
    console.log('Handled occasion params - roleoccasions:', this.roleoccasions);
  }

  private handleWebParams(): void {
    let storedForm: any = JSON.parse(localStorage.getItem('web') || '{}');

    if (Object.keys(storedForm).length !== 0) {
      this.type_field = 'filter_result';
      this.searchSelection = null;
      this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });

      this.form.patchValue({
        price_from: storedForm?.price_from,
        price_to: storedForm?.price_to,
        is_promoted: storedForm?.is_promoted,
        shipment_type: storedForm?.shipment_type || 'all',
      });

      this.rolecategories = [];
      this.roleoccasions = [];
      this.rolerates = [];
      this.form.controls['categories_ids'].reset();
      this.form.controls['occasions_ids'].reset();
      this.form.controls['ratings'].reset();

      for (const [key, value] of Object.entries(storedForm)) {
        switch(key) {
          case 'categories_ids':
            this.rolecategories = value as any[];
            break;
          case 'occasions_ids':
            this.roleoccasions = value as any[];
            break;
          case 'ratings':
            this.rolerates = value as any[];
            break;
          case 'type':
            this.searchSelection = value;
            break;
        }
      }
      this.patchValues();
    } else {
      this.resetForm();
    } 
  }

  private handleTypeParams(params: any): void {
    this.form.reset();

    const typeValue = Object.values(params)[0];

    switch(typeValue) {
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
    this.searchSelection = 'stores';
    this.type_field = this.searchInputValue ? 'search_results' : Object.values(this.route.snapshot.queryParams)[0];
    this.form.patchValue({
      price_from: null,
      price_to: null,
      shipment_type: 'all'
    });
  }

  private handleProductsType(): void {
    this.type_field = this.searchInputValue ? 'search_results' : Object.values(this.route.snapshot.queryParams)[0];
    this.searchSelection = 'products';
    this.tabValue = 'products';
    this.form.patchValue({
      is_promoted: null,
      shipment_type: 'all'
    });
  }

  private handleServicesType(): void {
    this.type_field = this.searchInputValue ? 'search_results' : Object.values(this.route.snapshot.queryParams)[0];
    this.searchSelection = 'services';
    this.tabValue = 'services';
    this.roleoccasions = [];
    this.form.controls['occasions_ids'].reset();
    this.form.patchValue({
      is_promoted: null,
      shipment_type: 'all'
    });
  }

  ngOnInit(): void {
    this.categoryList();
    this.occasionsList();

    merge(
      this.changeSubject.pipe(map(() => ({ type: 'normal' }))),
      this.priceChangeSubject.pipe(map(() => ({ type: 'price' })))
    )
    .pipe(
      switchMap((e: any) => {
        const waitTime = e.type === 'price' ? 3000 : 1500;
        return timer(waitTime).pipe(map(() => e.type));
      })
    )
    .subscribe(() => {
      this.applyForm();
    });
  }

  ngAfterViewInit() {
    timer(100).subscribe(() => {
      let SubSelectedForm: any = JSON.parse(localStorage.getItem('SubSelectedForm') || '{}');
      if (Object.keys(SubSelectedForm).length !== 0) {
        this.filterDateEvent.emit(SubSelectedForm);
      }
    });
  }

  ngOnDestroy() {
    this.destroy$ = true;
  }

  Categories(): FormArray {
    return this.form.get('categories_ids') as FormArray;
  }

  Occasions(): FormArray {
    return this.form.get('occasions_ids') as FormArray;
  }

  Rates(): FormArray {
    return this.form.get('ratings') as FormArray;
  }

  categoryList() {
    this.public_service.homeCategories.subscribe((categories: any) => {
      if (this.destroy$) return;

      this.categories = categories;
      this.Categories().clear();
      
      this.categories.forEach((category: any, i: number) => {
        const isSelected = this.rolecategories.includes(category.id);
        this.Categories().push(this.formBuilder.control(isSelected));
      });
    });
  }

  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response: any) => response)).subscribe((occasions: any) => {
      if (this.destroy$) return;

      this.occasions = occasions;
      this.Occasions().clear();
      
      this.occasions.forEach((occasion: any, i: number) => {
        const isSelected = this.roleoccasions.includes(occasion.id);
        this.Occasions().push(this.formBuilder.control(isSelected));
      });
    });
  }

  patchValues() {
    // تحديث الفورم بناء على القيم المحددة
    if (this.categories && this.categories.length > 0) {
      this.categories.forEach((category: any, i: number) => {
        const isSelected = this.rolecategories.includes(category.id);
        if (this.Categories().length > i) {
          this.Categories().at(i).patchValue(isSelected);
        }
      });
    }
  
    if (this.occasions && this.occasions.length > 0) {
      this.occasions.forEach((occasion: any, i: number) => {
        const isSelected = this.roleoccasions.includes(occasion.id);
        if (this.Occasions().length > i) {
          this.Occasions().at(i).patchValue(isSelected);
        }
      });
    }
  
    if (this.rates && this.rates.length > 0) {
      this.rates.forEach((rate: any, i: number) => {
        const isSelected = this.rolerates.includes(rate.id);
        if (this.Rates().length > i) {
          this.Rates().at(i).patchValue(isSelected);
        }
      });
    }
  
    console.log('Form values after patching:', this.form.value);
  }
  applyForm() {
    if (this.destroy$) return;

    this.filter_service.setRefreshTitle({ title: 'filter_result', value: this.searchInputValue });
    
    this.selectedCategoriesId = this.form.value.categories_ids
      .map((checked: any, i: any) => checked ? this.categories[i]?.id : null)
      .filter((value: any) => value !== null);

    this.selectedOccasionsId = this.form.value.occasions_ids
      .map((checked: any, i: any) => checked ? this.occasions[i]?.id : null)
      .filter((value: any) => value !== null);

    this.selectedRatingsId = this.form.value.ratings
      .map((checked: any, i: any) => checked ? this.rates[i]?.id : null)
      .filter((value: any) => value !== null);

    this.sendForm = {
      categories_ids: this.selectedCategoriesId,
      occasions_ids: this.selectedOccasionsId,
      ratings: this.selectedRatingsId,
      shipment_type: this.form.value.shipment_type,
      is_promoted: this.form.value.is_promoted,
      price_from: this.form.value.price_from,
      price_to: this.form.value.price_to,
      type: null,
      from_web: 1,
      search_by_name: this.searchInputValue ? this.searchInputValue : null,
    };

    // تنظيف الفورم من القيم الفارغة
    this.cleanForm();

    this.setFormType();

    this.navigateAndSave();
  }

  private cleanForm(): void {
    for (const [key, value] of Object.entries(this.sendForm)) {
      if (value == null && !Array.isArray(value)) {
        delete this.sendForm[key];
      } else if (Array.isArray(value)) {
        if (value.length == 0) {
          delete this.sendForm[key];
        }
      }
    }
  }

  private setFormType(): void {
    switch(this.type_field) {
      case 'occasion':
        this.sendForm.type = this.tabValue;
        break;
      case 'products':
      case 'services':
      case 'best_products':
      case 'best_services':
        this.sendForm.type = this.searchSelection;
        break;
      case 'category':
      case 'stores':
      case 'top_seller':
        this.sendForm.type = null;
        break;
      case 'search_results':
        if (this.searchSelection === 'products' || this.searchSelection === 'services') {
          this.sendForm.type = this.searchSelection;
        } else if (this.searchSelection === 'stores') {
          this.sendForm.type = null;
        }
        break;
      case 'filter_result':
        this.sendForm.type = this.searchSelection;
        break;
    }
  }

  private navigateAndSave(): void {
    if (this.searchInputValue) {
      this.router.navigate(['/filter'], { queryParams: { 'web': (10 * Math.random()).toFixed(), 'key': this.searchInputValue } });
    } else {
      this.router.navigate(['/filter'], { queryParams: { 'web': (10 * Math.random()).toFixed() } });
    }

    localStorage.setItem('web', JSON.stringify(this.sendForm));

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
 

  changeFilter() {
    this.changeSubject.next(true);
    this.getFormDate();
  }

  changePriceFilter() {
    this.priceChangeSubject.next(true);
    this.getFormDate();
  }

  getFormDate() {
    const selectedCategoriesObj = this.form.value.categories_ids
      .map((checked: any, i: any) => checked ? this.categories[i] : null)
      .filter((value: any) => value !== null);
  
    const selectedOccasionsObj = this.form.value.occasions_ids
      .map((checked: any, i: any) => checked ? this.occasions[i] : null)
      .filter((value: any) => value !== null);
  
    const selectedRatingsObj = this.form.value.ratings
      .map((checked: any, i: any) => checked ? this.rates[i] : null)
      .filter((value: any) => value !== null);
  
    const filterData = {
      categories_ids: selectedCategoriesObj,
      occasions_ids: selectedOccasionsObj,
      ratings: selectedRatingsObj,
      shipment_type: this.form.value.shipment_type
    };
  
    console.log('Sending filter data:', filterData); // إضافة console.log
    
    this.filterDateEvent.emit(filterData);
    localStorage.setItem('SubSelectedForm', JSON.stringify(filterData));
    this.filter_service.setRefreshSideFilter(filterData);
  }
}