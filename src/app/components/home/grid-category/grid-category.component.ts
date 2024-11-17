import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'grid-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid-category.component.html',
  styleUrl: './grid-category.component.scss'
})
export class GridCategoryComponent implements OnInit{
  @Input() cicon!: string;
  @Input() clabel!: string;
  ngOnInit(): void {
   //console.log(this.cicon , this.clabel)
  }
 
}
