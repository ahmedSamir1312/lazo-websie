import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../../services/cart.service';
@Component({
  selector: 'item-lists',
  standalone: true,
  imports: [ CommonModule,FormsModule, ReactiveFormsModule , MatRadioModule],
  templateUrl: './item-lists.component.html',
  styleUrl: './item-lists.component.scss'
})
export class ItemListsComponent implements OnInit {
  public detail_lists :any=[]
  public bool_arr:any=[]
  public form:FormGroup;
  public type:any= this.route.snapshot.params['type']
  @Input('data') data:any;
  @ViewChild('elem',{static:false}) elem!: ElementRef;
 
  constructor(private formBuilder:FormBuilder ,private cart:CartService  ,private route:ActivatedRoute) {
    this.form = this.formBuilder.group({ 
      lists: new FormArray([]) 
    })
  }

  ngOnInit(): void {
    this.detail_lists=this.data ;
 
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
    // this.form.value.lists[parent_index].radios[child_index]=true;
    //  this.form.value.lists[parent_index].radios.forEach((element:any ,index:any) => {
    //   if (child_index!=index) {
    //     this.form.value.lists[parent_index].radios[index]=false;
    //  }
    // });  

    (this.f['lists']['controls'][parent_index]['controls']['radios']['controls']).map((rad:any , indx:any) => {
      if(indx==child_index) {
        this.form.value.lists[parent_index].radios[indx]=true;
        this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][indx].patchValue(true)
      }
      else {
        this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][indx].patchValue(false)
      }
      console.log(indx,child_index)
     });
    
   this.checkValue()
  }

  storedLists:any=[]
  selected_checks:any=[]
  checkValue() {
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
      let choices:any = [...this.selected_checks , ...this.selected_radios] // collect radio and check value in one array 
      let selected_list_items_ids:any=this.convertArrayOfObjToStr(choices) // send to api 
     // console.log("selected_list_items_ids" ,selected_list_items_ids)
      let lists = this.storedLists.map((x:any) =>  x.list ); //get list ids
      let simpleArray:any = lists.filter((element:any, i:any) => i === lists.indexOf(element)); // remove redundant from list ids
      let selected_list_ids:any = simpleArray.join(','); // send to api 
      // console.log("selected_list_ids" ,selected_list_ids)

      if(choices.length!=0) { 
        switch(this.type) {
          case 'product': {
            let form = {
              product_selected_list_ids :selected_list_ids ,
              product_selected_list_items_ids :selected_list_items_ids ,
            }
            console.log("form",form)
            this.cart.setRefreshList(form)
            break ;
          }
          case 'service':{
            let form = {
              service_selected_list_ids :selected_list_ids ,
              service_selected_list_items_ids :selected_list_items_ids ,
            }
            console.log("form",form)
            this.cart.setRefreshList(form)
            break ;
          }
        }
      }
     
     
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

  resetList(parent_index:any) {
   (this.f['lists']['controls'][parent_index]['controls']['radios']['controls']).forEach((rad:any , indx:any) => {
     this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][indx].patchValue(false)
    });
   this.checkValue();
  } 
}

 