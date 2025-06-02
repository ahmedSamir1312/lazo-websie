import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FilterStoreCategoriesComponent } from '../../components/preview-details/store-details/filter-store-categories/filter-store-categories.component';
import { DetailsService } from '../../services/details.service';

@Component({
  selector: 'category-filter',
  standalone: true,
  imports: [FilterStoreCategoriesComponent,TranslateModule],
  templateUrl: './mobile-category-filter.component.html',
  styleUrl: './mobile-category-filter.component.scss'
})
export class MobileCategoryFilterComponent implements OnInit {
  constructor(private details_service:DetailsService) {}
  ngOnInit(): void {
    let checked_categories =JSON.parse(sessionStorage.getItem('category_filter') || '{}')
    if(Object.keys(checked_categories).length!=0) {
      this.details_service.setRefreshSideCategoriesFilter({status:true , selected:checked_categories})
    }
  }

  resetFormCategories() {
    this.details_service.setRefreshSideCategoriesFilter(null)
    sessionStorage.removeItem('category_filter')
  }
}
  