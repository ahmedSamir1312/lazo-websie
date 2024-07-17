import { Component, OnInit } from '@angular/core';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AccordionModule } from 'ngx-bootstrap/accordion';
@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [AccordionModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {
 
  }

}
