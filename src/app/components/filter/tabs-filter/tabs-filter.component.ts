import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [ CommonModule,MatTabsModule ,RouterModule],
  templateUrl: './tabs-filter.component.html',
  styleUrl: './tabs-filter.component.scss'
})
export class TabsComponent implements OnInit{

  statusLabel:any;
  statusIndex:any;
  matTabGroup!: any;
 
  constructor(){
    if(sessionStorage.getItem('tab')){
      this.matTabGroup=sessionStorage.getItem('tab')?.toString()
    }
  }

  resetShowItem(event:any) {
    this.statusLabel =(event.tab.textLabel).toLowerCase() 
    this.statusIndex =event.index
 }

  ngOnInit(): void {
  
  }

}
