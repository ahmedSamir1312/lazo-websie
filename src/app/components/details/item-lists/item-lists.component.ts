import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
 
import {MatRadioModule} from '@angular/material/radio';
 
import { timer } from 'rxjs';
@Component({
  selector: 'app-item-lists',
  standalone: true,
  imports: [ CommonModule,FormsModule, ReactiveFormsModule , MatRadioModule],
  templateUrl: './item-lists.component.html',
  styleUrl: './item-lists.component.scss'
})
export class ItemListsComponent implements OnInit {
  @ViewChild('elem',{static:false}) elem!: ElementRef;
  public detail_lists :any=[]
  public bool_arr:any=[]
  @Input('data') data:any;
  public form:FormGroup;
  constructor(private formBuilder:FormBuilder , ) {
    this.form = this.formBuilder.group({ 
      lists: new FormArray([]) 
    })
  }

  ngOnInit(): void {
    this.detail_lists=this.data ;
  //  console.log("data",this.detail_lists)
    
    if( this.detail_lists && this.detail_lists.length != 0 ) {    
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
  
  selected_radios:any=[]
  radioValue(parent_index:any , child_index:any ) {
    this.form.value.lists[parent_index].radios[child_index]=true;
    this.form.value.lists[parent_index].radios.forEach((element:any ,index:any) => {
      if (child_index!=index) {
        this.form.value.lists[parent_index].radios[index]=false;
      }
    });
   /////////////////////final selected radios////////////////////////

   this.checkValue()
  //   this.selected_radios = [];
  //   if(this.form.value?.lists.length!=0) {
  //   this.form.value?.lists.forEach((list:any ,i:any ) => { 
  //     list.radios.forEach((rad:any , e:any)=>{
  //       if(rad==true) {
  //         this.selected_radios.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
  //       }
  //     })
  //   })
  //  }
  //   console.log("selected_radios",this.selected_radios)
  }

  storedLists:any=[]
  selected_checks:any=[]
  checkValue() {
    /////////////////////final selected checks////////////////////////
    this.selected_checks=[]
    this.selected_radios = [];
    if(this.form.value?.lists.length!=0) {
      this.form.value?.lists.forEach((list:any ,i:any ) => { 
        list.items.forEach((item:any , e:any)=>{
          if(item==true) {
            this.selected_checks.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
          }
        })

        list.radios.forEach((rad:any , e:any)=>{
          if(rad==true) {
            this.selected_radios.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
          }
        })
     })
      console.log("selected_radiosselected_radiosselected_radiosselected_radiosselected_radios",this.selected_radios)
      let choices:any = [...this.selected_checks , ...this.selected_radios] // collect radio and check value in one array 
      let product_selected_list_items_ids:any=this.convertArrayOfObjToStr(choices) // send to api 
      console.log("product_selected_list_ids" ,product_selected_list_items_ids)
      let lists = this.storedLists.map((x:any) =>  x.list ); //get list ids
      let simpleArray:any = lists.filter((element:any, i:any) => i === lists.indexOf(element)); // remove redundant from list ids
      let product_selected_list_ids:any = simpleArray.join(','); // send to api 
      console.log("product_selected_list_ids" ,product_selected_list_ids)
    }
  }

  get f():any {return this.form.controls}
 
  convertArrayOfObjToStr(arrOfobjs:any){
    var subv=[]
    var newArray = arrOfobjs.reduce(function(acc:any, curr:any) {
      var findIfNameExist = acc.findIndex(function(item:any) {
         return item.list === curr.list;
       })
       if (findIfNameExist === -1) {
         let obj = {
           'list': curr.list,
           "value": [curr.items] 
         }
         acc.push(obj)
       } 
       else {
       acc[findIfNameExist].value.push(curr.items)
       }
   
       return acc;
      }, []); 
   
   
     this.storedLists = newArray.sort((s1:any, s2:any) => {
       return s1.list - s2.list;
     });
    
      for(var i=0 ; i<newArray.length ; i++){
        subv.push(newArray[i].value)
     }
     
     let finalStr = subv.map((a:any) => a.join(",")).join('|');

    return finalStr ;
  }

  resetList(parent_index:any  ) {
    console.log("parent_indexparent_indexparent_index",parent_index) ;
   console.log("this.f['controls']['list']['controls']", this.f['lists']['controls'][parent_index]['controls']['radios']['controls'] )  ;
  (this.f['lists']['controls'][parent_index]['controls']['radios']['controls']).forEach((rad:any , indx:any) => {
   (<HTMLInputElement>document.getElementsByClassName('input-radio')[(parent_index+1)+indx]).checked=false
    this.f['lists']['controls'][parent_index]['controls']['radios'].reset()
    });
    this.checkValue();
  } 
}

 