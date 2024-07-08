import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import {MatMenuModule, MatMenuTrigger} from '@angular/material/menu';
import { AutoFocusDirective } from '../../directives/auto-focus.directive';
@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [CollapseModule , MatMenuModule ,AutoFocusDirective],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss'
})
export class TopbarFilterComponent implements OnInit {
  @ViewChild('menuTrigger' ,{static:false}) menu!: MatMenuTrigger
  @ViewChild('menuTrigger2',{static:false}) menu2!: MatMenuTrigger

  @ViewChild('search',{static:false})search!:ElementRef;
  constructor(){ }
  ngOnInit(): void {
    
 
  }

  items:any =['Categories','Occasions'] 
  data:any=[]

  Filter(type:any) {
    switch (type) {
      case 'Categories' : {
        this.data=[]
        this.data.push("a")
        this.data.push("b")
        this.data.push("c")

        console.log(type,this.data)
        break ;
      } ;
      case 'Occasions' : {
        this.data=[]
        this.data.push("d")
        this.data.push("e")
        this.data.push("f")
        this.data.push("g")
        this.data.push("h")
        console.log(type,this.data)
        break ;
      } ;
    }
  }

  Search() {
    // console.log("search" , this.search.nativeElement.value)
  }
}
