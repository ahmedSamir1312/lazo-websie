import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SideFilterComponent } from '../../components/filter/side-filter/side-filter.component';
import { EventEmitterService } from '../../services/event-emitter.service';

@Component({
  selector: 'filter',
  standalone: true,
  imports: [CommonModule,SideFilterComponent],
  templateUrl: './mobile-side-filter.component.html',
  styleUrl: './mobile-side-filter.component.scss'
})
export class MobileSideFilterComponent implements OnInit{
  
  constructor( private eventEmitterService: EventEmitterService) {}
  ngOnInit(): void {
  }

  filterMenuToggle(){ 
    document.body.style.overflowY = 'auto';
  } 
}
