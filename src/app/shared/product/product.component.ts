import { Component, Input,  OnInit } from '@angular/core';
// import { FeatherModule } from 'angular-feather';
import { BreakpointObserver } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { MissingImageDirective } from '../../directives/missing-image.directive';
import {  Router, RouterModule } from '@angular/router';
 
import { HttpClientModule } from '@angular/common/http';
 
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule ,HttpClientModule , RouterModule,MissingImageDirective  ] ,  
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})

export class ProductComponent implements OnInit{
  isMobile:boolean=false ;
  @Input('data') data:any;
  items:any=[];
  type:any='';
  constructor(private observer:BreakpointObserver , public router:Router) {
    this.observer.observe(['(max-width:500px)']).subscribe((screenSizes: any) => {  
      if (screenSizes.matches) {
        this.isMobile = true;
      } else {
        this.isMobile = false;
      }
    })
 
  } 

  ngOnInit(): void {
    this.type=this.data.type;
    this.items=this.data.values;
  // console.log("ProductComponent", this.type)
  }

  ngAfterViewInit(){
    
    // let parentElem = <HTMLElement> document.querySelector("#two");
    // let childElem = <HTMLElement> document.querySelector("#two span");
  
    // if (parentElem.clientWidth < childElem.clientWidth) {
    //   childElem.classList.add("animate");
    //   console.log("animateanimateanimateanimate")
    // }
    } 
}
