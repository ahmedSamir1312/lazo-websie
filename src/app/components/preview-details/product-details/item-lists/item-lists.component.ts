import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ActivatedRoute } from '@angular/router';
import { timer } from 'rxjs';
import { CartService } from '../../../../services/cart.service';
 
@Component({
  selector: 'item-lists',
  standalone: true,
  imports: [ CommonModule,FormsModule, ReactiveFormsModule , MatRadioModule],
  templateUrl: './item-lists.component.html',
  styleUrl: './item-lists.component.scss'
})
export class ItemListsComponent implements OnInit {
  public item_in_cart:boolean=false;
  public detail_lists :any=[]
  public bool_arr:any=[]
  public form:FormGroup;
  public type:any= this.route.snapshot.params['type']
  @Input('data') data:any;
  @ViewChild('elem',{static:false}) elem!: ElementRef;
 
  public choices:any = [] 
  public storedLists:any=[]
  public selected_checks:any=[]
  public selected_list_items_ids:any
  public selected_list_ids:any

  constructor(private formBuilder:FormBuilder ,private cart:CartService  ,private route:ActivatedRoute) {
    this.form = this.formBuilder.group({ 
      lists: new FormArray([]) 
    })
  }

  ngOnInit(): void {
    this.detail_lists=this.data?.data ;
    this.item_in_cart=this.data?.in_cart ;
    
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

   //empty list   
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{  
      this.item_in_cart=res?.in_cart;
      if(Object.keys(res?.list).length==0) {
        // this.data.in_cart=false ;
        this.form.reset()
      }
    })
  }
  // public checkOutlist:any=[
  //   {
  //       "id": 309,
  //       "product_id": "159",
  //       "name_en": "Lorem Ipsum is simply dummy text of the printing",
  //       "name_ar": "Lorem Ipsum is simply dummy text of the printing",
  //       "is_multi_selectable": "1",
  //       "max_selectable_items_number": "2",
  //       "created_at": "2024-08-14T09:19:52.000000Z",
  //       "updated_at": "2024-08-14T09:19:52.000000Z",
  //       "name": "Lorem Ipsum is simply dummy text of the printing",
  //       "total_price": 191,
  //       "client_selected_items_in_cart": [
  //           {
  //               "id": "548",
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": "30.00",
  //               "created_at": "2024-08-14 09:19:52",
  //               "updated_at": "2024-08-14 09:19:52"
  //           },
  //           {
  //               "id": "550",
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": "20.00",
  //               "created_at": "2024-08-14 09:19:52",
  //               "updated_at": "2024-08-14 09:19:52"
  //           }
  //       ],
  //       "client_selected_items_in_order": null,
  //       "items": [
  //           {
  //               "id": 548,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 30,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 549,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 41,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 550,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 20,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 551,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 20,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 552,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 20,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 553,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 20,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 554,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 555,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 556,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 557,
  //               "product_list_id": "309",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           }
  //       ]
  //   },
  //   {
  //       "id": 310,
  //       "product_id": "159",
  //       "name_en": "Lorem Ipsum is simple",
  //       "name_ar": "Lorem Ipsum is simple",
  //       "is_multi_selectable": "0",
  //       "max_selectable_items_number": "1",
  //       "created_at": "2024-08-14T09:19:52.000000Z",
  //       "updated_at": "2024-08-14T09:19:52.000000Z",
  //       "name": "Lorem Ipsum is simple",
  //       "total_price": 20,
  //       "client_selected_items_in_cart": [
  //           {
  //               "id": "558",
  //               "product_list_id": "310",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": "10.00",
  //               "created_at": "2024-08-14 09:19:52",
  //               "updated_at": "2024-08-14 09:19:52"
  //           }
  //       ],
  //       "client_selected_items_in_order": null,
  //       "items": [
  //           {
  //               "id": 558,
  //               "product_list_id": "310",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           },
  //           {
  //               "id": 559,
  //               "product_list_id": "310",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 10,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           }
  //       ]
  //   },
  //   {
  //       "id": 311,
  //       "product_id": "159",
  //       "name_en": "Lorem Ipsum is simple",
  //       "name_ar": "Lorem Ipsum is simple",
  //       "is_multi_selectable": "0",
  //       "max_selectable_items_number": "1",
  //       "created_at": "2024-08-14T09:19:52.000000Z",
  //       "updated_at": "2024-08-14T09:19:52.000000Z",
  //       "name": "Lorem Ipsum is simple",
  //       "total_price": 30,
  //       "client_selected_items_in_cart": null,
  //       "client_selected_items_in_order": null,
  //       "items": [
  //           {
  //               "id": 560,
  //               "product_list_id": "311",
  //               "name_en": "Lorem Ipsum is simple",
  //               "name_ar": "Lorem Ipsum is simple",
  //               "price": 30,
  //               "created_at": "2024-08-14T09:19:52.000000Z",
  //               "updated_at": "2024-08-14T09:19:52.000000Z",
  //               "name": "Lorem Ipsum is simple"
  //           }
  //       ]
  //   }
  // ]

  ngAfterViewInit(){
    timer(500).subscribe((res:any)=>{
      if(this.item_in_cart==true){
        if( this.detail_lists && this.detail_lists.length != 0 ) {    
          for(let i=0 ; i<this.detail_lists.length ; i++) {
            if(this.detail_lists[i]?.is_multi_selectable=='1') { 
              if(this.detail_lists[i]?.client_selected_items_in_cart?.length!=0 && this.detail_lists[i]?.items?.length!=0) {
              for (let t = 0; t < this.detail_lists[i]?.items?.length; t++) {
                for (let j = 0; j < this.detail_lists[i]?.client_selected_items_in_cart?.length; j++) {
                  if ( this.detail_lists[i]?.items[t]?.id == this.detail_lists[i]?.client_selected_items_in_cart[j]?.id) {
                    this.f['lists']['controls'][i]['controls']['items']['controls'][t].value=true 
                    this.form.value.lists[i].items[t]=true;
                    } 
                  }
                }
              }
            }
            else { 
              if(this.detail_lists[i]?.client_selected_items_in_cart?.length!=0 && this.detail_lists[i]?.items?.length!=0) {
                for (let t = 0; t < this.detail_lists[i]?.items?.length; t++) {
                  for (let j = 0; j < this.detail_lists[i]?.client_selected_items_in_cart?.length; j++) {
                    if ( this.detail_lists[i]?.items[t]?.id == this.detail_lists[i]?.client_selected_items_in_cart[j]?.id) {
                      this.f['lists']['controls'][i]['controls']['radios']['controls'][t].value=true;
                      this.form.value.lists[i].radios[t]=true;
                    }
                  }
                }
              }
            }
          }
        }
        this.checkValue()  
      }
    })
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
    this.form.value.lists[parent_index].radios.forEach((element:any ,index:any) => {
      if (child_index!=index) {
        this.form.value.lists[parent_index].radios[index]=false;
        this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][index].value=false 
       
     }else {
       this.form.value.lists[parent_index].radios[index]=true;
      this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][index].value=true 
     }
    });  

    // console.log("elem",this.f['lists']['controls'][parent_index]['controls']['radios']['controls'])
    this.checkValue()
  }

 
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
      this.choices = [...this.selected_checks , ...this.selected_radios] // collect radio and check value in one array 
      let form:any ;
      if(this.choices.length!=0) {
       this.selected_list_items_ids=this.convertArrayOfObjToStr(this.choices) // send to api 
        let lists = this.storedLists.map((x:any) =>  x.list ); //get list ids
        let simpleArray:any = lists.filter((element:any, i:any) => i === lists.indexOf(element)); // remove redundant from list ids
        this.selected_list_ids = simpleArray.join(','); // send to api 
        // console.log("selected_list_ids",this.selected_list_ids)
        // console.log("selected_list_items_ids",this.selected_list_items_ids)
        switch(this.type) {
          case 'product': {
            form = {
               product_selected_list_ids :this.selected_list_ids ,
               product_selected_list_items_ids :this.selected_list_items_ids ,
             }
            this.cart.setRefreshSelectedList({list:form , in_cart:this.item_in_cart})
            break ;
          }
          case 'service':{
             form = {
               service_selected_list_ids :this.selected_list_ids ,
               service_selected_list_items_ids :this.selected_list_items_ids ,
             }
            this.cart.setRefreshSelectedList({list:form , in_cart:this.item_in_cart})
            break ;
          }
        }
      }
      else {
        form = {}
        this.cart.setRefreshSelectedList({list:{} , in_cart:this.item_in_cart})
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
    this.form.value.lists[parent_index].radios[indx]=false;
     this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][indx].patchValue(false)
    });
   this.checkValue();
  } 

  
}

 