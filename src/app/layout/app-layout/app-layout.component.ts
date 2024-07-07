import { Component } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TopbarFilterComponent } from '../../shared/topbar-filter/topbar-filter.component';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [NavbarComponent ,TopbarFilterComponent],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss'
})
export class AppLayoutComponent {
 

}

