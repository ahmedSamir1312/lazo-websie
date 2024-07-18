import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SideFilterComponent } from '../../side-filter/side-filter.component';
 
@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [SideFilterComponent],
  templateUrl: './filter.component.html', 
  styleUrl: './filter.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class FilterComponent implements OnInit {
  constructor(){} 
  ngOnInit(): void {
 
  }
  
} 
