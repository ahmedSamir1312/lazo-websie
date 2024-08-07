import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
 
import {MatRadioModule} from '@angular/material/radio';
@Component({
  selector: 'app-item-lists',
  standalone: true,
  imports: [ CommonModule,FormsModule, ReactiveFormsModule , MatRadioModule],
  templateUrl: './item-lists.component.html',
  styleUrl: './item-lists.component.scss'
})
export class ItemListsComponent implements OnInit {
  public detail_lists :any=[]
  @Input('data') data:any;
  public form:FormGroup;
  constructor(private formBuilder:FormBuilder , ) {
    this.form = this.formBuilder.group({ 
      lists: new FormArray([]) 
    })
  }

  ngOnInit(): void {
    this.detail_lists=this.data ;
    console.log("data",this.detail_lists)

    for(let i=0 ; i<this.detail_lists.length ; i++) {
      this.addList();

      if(this.detail_lists[i]?.is_multi_selectable=='1') { 
        for(let j=0; j<this.detail_lists[i]?.items.length ; j++){  
          this.addItem(i);
        }
      }
      else {
        for(let j=0; j<this.detail_lists[i]?.items.length ; j++){  
          this.addRadios(i)  
        }
      }
    }
  }

  lists():any {
    return this.form.get('lists') as FormArray;
  }

  newList(): FormGroup {
    return  this.formBuilder.group({
        items: this.formBuilder.array([]),
        radios: this.formBuilder.array([]),
    });
  }

  addList() {
    this.lists().push(this.newList()); 
  } 
 
  items(index:any):any {
     return this.f.lists['controls'][index].get('items') as FormArray;
  }

  addItem(index:any )  { 
    this.items(index).push(new FormControl(false))
  }

  radios(index:any):any {
    return this.f.lists['controls'][index].get('radios') as FormArray;
  }
 
  addRadios(index:any)  {  
     this.radios(index).push(new FormControl(false))
  }
 
 
  radioValue(parent_index:any , child_index:any ) {
    this.form.value.lists[parent_index].radios[child_index]=true;
    this.form.value.lists[parent_index].radios.forEach((element:any ,index:any) => {
      if (child_index!=index) {
        this.form.value.lists[parent_index].radios[index]=false;
      }
    });
    
  }
  
  get f():any {return this.form.controls}

  Submit() {
    let itemArr:any = [];
    let radiosArr:any = [];
    if(this.form.value?.lists.length!=0) {
      this.form.value?.lists.forEach((list:any ,i:any ) => { 
          list.items.forEach((item:any , e:any)=>{
            if(item==true) {
              itemArr.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
            }
           })

          list.radios.forEach((rad:any , e:any)=>{
            if(rad==true) {
             radiosArr.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
            }
          })
        
      })
       console.log("itemArr",itemArr)
       console.log("radiosArr",radiosArr)
    }
    
   
   // console.log(" value",this.form.value)
  }
}
