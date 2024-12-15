import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'empty-cart',
  standalone: true,
  imports: [CommonModule,TranslateModule],
  templateUrl: './empty-cart.component.html',
  styleUrl: './empty-cart.component.scss'
})
export class EmptyCartComponent implements OnInit{
  ngOnInit(): void {
 
  }

}
