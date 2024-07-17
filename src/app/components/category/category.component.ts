import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
import { PublicService } from '../../public.service';
 
@Component({
  selector: 'app-category',
  standalone: true,
  imports: [ ],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss',
 
})
export class CategoryComponent implements OnInit {  
  categories:any=[];
  constructor(private public_service:PublicService) {}
  ngOnInit(): void {
   this.categoryList();
  }

  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
     // console.log("homeCategories",this.categories)
    })
  }

 
}
