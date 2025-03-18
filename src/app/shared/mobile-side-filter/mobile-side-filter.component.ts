import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { SideFilterComponent } from '../../components/filter/side-filter/side-filter.component';

@Component({
  selector: 'filter',
  standalone: true,
  imports: [CommonModule,SideFilterComponent],
  templateUrl: './mobile-side-filter.component.html',
  styleUrl: './mobile-side-filter.component.scss'
})
export class MobileSideFilterComponent implements OnInit{
  @Output() filterEvent = new EventEmitter<boolean>();
  ngOnInit(): void {
  
  }
  // filterMenuToggle(event:any){
  //   this.filterEvent.emit(false)
  // } 
}
