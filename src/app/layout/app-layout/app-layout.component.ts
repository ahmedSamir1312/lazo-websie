import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
import { ViewportScroller } from '@angular/common';
 
@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule,NavbarComponent ,TopbarFilterComponent],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss'
})
export class AppLayoutComponent implements OnInit{
 
  constructor() {
  }

  ngOnInit(): void {
  }
  

}

