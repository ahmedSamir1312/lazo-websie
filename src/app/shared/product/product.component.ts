import { Component, Input,  OnInit } from '@angular/core';
// import { FeatherModule } from 'angular-feather';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ ], //FeatherModule
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})

export class ProductComponent implements OnInit{
  @Input('data') data:any;
  items:any=[];
  type:any='';
  constructor() {
    
  } 
  ngOnInit(): void {
    this.type=this.data.type;
    this.items=this.data.values;
  //  console.log("items",this.items )
  }
  
}
