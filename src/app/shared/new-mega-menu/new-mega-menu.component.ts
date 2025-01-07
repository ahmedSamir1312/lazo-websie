import { Component, OnInit } from '@angular/core';
import { MegaMenuDirective } from '../../directives/mega-menu.directive';

@Component({
  selector: 'mega-menu',
  standalone: true,
  imports: [MegaMenuDirective],
  templateUrl: './new-mega-menu.component.html',
  styleUrl: './new-mega-menu.component.scss'
})
export class NewMegaMenuComponent implements OnInit {
  constructor() { }
  ngOnInit(): void {
  }

}
