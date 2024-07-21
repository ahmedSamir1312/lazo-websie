import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { map } from 'rxjs';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { PublicService } from '../public.service';

@Component({
  selector: 'app-side-filter',
  standalone: true,
  imports: [MatCheckboxModule,AccordionModule , FormsModule , ReactiveFormsModule],
  templateUrl: './side-filter.component.html',
  styleUrl: './side-filter.component.scss'
})
export class SideFilterComponent implements OnInit {
  categories:any=[];
  occasions:any=[];
  rates:any=['1/5','2/5','3/5','4/5','5/5']
  form!:FormGroup;
  rolecategories:any = [1, 2];
  roleoccasions:any=[1,5]
 
  constructor(private public_service:PublicService ,private formBuilder:FormBuilder) {
    this.categoryList();
    this.occasionsList();
  }

  ngOnInit(): void {
    const cats = this.categories.map((control:any) => this.formBuilder.control(false));
    const occa = this.occasions.map((control:any) => this.formBuilder.control(false));
    const rate = this.rates.map((control:any) => this.formBuilder.control(false));
 
    this.form = this.formBuilder.group({ 
      price_from:[null,Validators.required],
      price_to:[null,Validators.required],
      categories_ids: this.formBuilder.array(cats), 
      occasions_ids: this.formBuilder.array(occa), 
      ratings:this.formBuilder.array(rate),
    })

    this.patchValue();
  }
 
  categoryList(){
    this.public_service.homeCategories.pipe(map((response:any)=>response)).subscribe((categories:any)=>{
      this.categories=categories;
     // console.log("Filter Categories",this.categories)
    })
  }

  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    // console.log("Filter Occasions",this.occasions)
    })
  }
 
  //////////////////////////////
  get Categories():any {
    return this.form.get('categories_ids') as FormArray;
  }

  get Occasions():any {
    return this.form.get('occasions_ids') as FormArray;
  }

  get Rates():any {
    return this.form.get('ratings') as FormArray;
  }
  
  patchValue() {
    this.categories.map((perm:any, i:any) => {
      if (this.rolecategories.indexOf(perm.id) !== -1) {
        this.Categories.at(i).patchValue(true)
      }
    })

    this.occasions.map((perm:any, i:any) => {
      if (this.roleoccasions.indexOf(perm.id) !== -1) {
        this.Occasions.at(i).patchValue(true)
      }
    })
 
  }

  applyForm() {
    const selectedCategories= this.form.value.categories_ids.map((checked:any, i:any) => checked ? this.categories[i].id : null).filter((value:any) => value !== null);
    const selectedOccasions= this.form.value.occasions_ids.map((checked:any, i:any) => checked ? this.occasions[i].id : null).filter((value:any) => value !== null);
    const selectedRatings= this.form.value.ratings.map((checked:any, i:any) => checked ? this.rates[i]: null).filter((value:any) => value !== null);
    let sendForm = {
      price_from : this.form.value.price_from ,
      price_to : this.form.value.price_to ,
      categories_ids:selectedCategories,
      occasions_ids:selectedOccasions,
      ratings:selectedRatings
    }
    // console.log("sendForm",sendForm)
  }

  resetForm(){
    this.form.reset();
    // console.log(this.form.value)
  }
} 
