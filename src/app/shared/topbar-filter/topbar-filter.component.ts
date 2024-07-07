import { Component, Input, OnInit } from '@angular/core';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import {MatMenuModule} from '@angular/material/menu';
@Component({
  selector: 'app-topbar-filter',
  standalone: true,
  imports: [CollapseModule , MatMenuModule  ],
  templateUrl: './topbar-filter.component.html',
  styleUrl: './topbar-filter.component.scss'
})
export class TopbarFilterComponent implements OnInit {
  
  constructor(){ }
  ngOnInit(): void {
    

  }

  items:any =['Categories','Occasions'] 
  data:any=[]

  filter(type:any) {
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
}
