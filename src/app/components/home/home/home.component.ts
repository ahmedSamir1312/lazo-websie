import { Component } from '@angular/core';
import { AutoFocusDirective } from '../../directives/auto-focus.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AutoFocusDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  
}
