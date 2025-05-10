import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ProductComponent } from '../../../../shared/product/product.component';
  
@Component({
  selector: 'wishlist-case-template',
  standalone: true,
  imports: [CommonModule,FormsModule ,RouterModule ,ProductComponent, TranslateModule],
  templateUrl: './wishlist-case-template.component.html',
  styleUrl: './wishlist-case-template.component.scss'
})
export class WishlistCaseTemplateComponent implements OnInit {
  show_item:boolean=false ;
  items:any=[];
  items_service:any=[];
  type:any;
  step:any;
  @Input('data') data:any;
  ngOnInit(): void {
     
  }

  ngOnChanges(changes:SimpleChanges) { 
    console.log("changes",changes)
    if(this.data.step!=0) {  
      this.show_item=this.data.show ;
      this.items =this.data.wishlist_items ;
      this.type = this.data.type ;
      this.step =this.data.step ;
     
    }
    else if (this.data.step==0){
      this.show_item=this.data.show ;
      this.items =this.data.wishlist_items ;
      this.items_service=this.data.wishlist_services;
      this.step =this.data.step ;
    } 

  console.log("data",this.data)
  // console.log("data",this.data)
    
  }

}
