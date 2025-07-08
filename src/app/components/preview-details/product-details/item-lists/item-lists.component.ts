import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ActivatedRoute } from '@angular/router';
import { timer } from 'rxjs';
import { CartService } from '../../../../services/cart.service';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../../../services/public.service';
 
@Component({
  selector: 'item-lists',
  standalone: true,
  imports: [ CommonModule,FormsModule,TranslateModule, ReactiveFormsModule , MatRadioModule],
  templateUrl: './item-lists.component.html',
  styleUrl: './item-lists.component.scss'
})
export class ItemListsComponent implements OnInit {
  public item_in_cart:boolean=false;
  public detail_lists :any=[]
  public bool_arr:any=[]
  public form:FormGroup;
  public type:any= this.route.snapshot.params['type']
  @Input('data') public data:any;
  @ViewChild('elem',{static:false}) elem!: ElementRef;
 
  public choices:any = [] 
  public storedLists:any=[]
  public selected_checks:any=[]
  public selected_list_items_ids:any
  public selected_list_ids:any

  constructor(private formBuilder:FormBuilder ,private public_service:PublicService,private cart:CartService  ,private route:ActivatedRoute) {
    this.form = this.formBuilder.group({ 
      lists: new FormArray([]) 
    })
  }
  observable_lists:any=[];
  product_price:any;
  ngOnInit(): void {
     this.detail_lists=this.data?.data ;
    // this.item_in_cart=this.data?.in_cart ;
     console.log(" item ",this.data ,this.data.cart_item_id ,this.detail_lists)
    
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
    // this.cart.getRefreshSelectedList().subscribe((res:any)=>{  
    //   this.item_in_cart=res?.in_cart;
    //   // this.observable_lists=res   ;
    //   //  console.log("REssss",res)
    //   // if(res.case=='edit') {
    //   //   this.detail_lists=res?.list ;
    //   //   this.detail_lists[0].case='edit';
    //   //   console.log("observable_lists observable_lists",this.detail_lists)
    //   // }
      
    //   if(Object.keys(res?.list).length==0 ) {
    //     // this.data.in_cart=false ;
        
    //       console.log("condition111",  this.data.cart_item_id , "condition2222",  res.cart_item_id  )
    //       if(res.type=='product')
    //       if( this.data.cart_item_id ==res.cart_item_id) {
           
    //         this.form.reset()
    //       }
          
       
    //   }
    // })

    this.cart.getRefreshEditedList().subscribe((res:any)=>{
       this.observable_lists=res
       if(res.length!=0) {

       }
       else {
        const localList:any=JSON.parse(sessionStorage.getItem('list')||'{}')
         if(Object.keys(localList).length!=0) {
          this.observable_lists=localList
         }
       }
    })
  }
  

  ngAfterViewInit(){
    this.product_price =this.data.item.price_after_discount ? this.data.item.price_after_discount : this.data.item.price 
    //console.log("product_price", this.product_price )
    this.public_service.setCount(this.product_price)
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{  
      this.item_in_cart=res?.in_cart;
      
      if(Object.keys(res?.list).length==0 ) {
        // this.data.in_cart=false ;
        if(this.data.item?.id==res.id){
          this.form.reset()
        }
        
      }
    })

    console.log("abbas" , this.detail_lists)
    timer(500).subscribe((res:any)=>{
      if(this.item_in_cart==true){
        if( this.detail_lists && this.detail_lists.length != 0 ) {    
          for(let i=0 ; i<this.detail_lists.length ; i++) {
            if(this.detail_lists[i]?.is_multi_selectable=='1') { 
              if(this.observable_lists[i]?.client_selected_items_in_cart?.length!=0 && this.detail_lists[i]?.items?.length!=0) {
              for (let t = 0; t < this.detail_lists[i]?.items?.length; t++) {
                for (let j = 0; j < this.observable_lists[i]?.client_selected_items_in_cart?.length; j++) {
                  if ( this.detail_lists[i]?.items[t]?.id == this.observable_lists[i]?.client_selected_items_in_cart[j]?.id) {
                    this.f['lists']['controls'][i]['controls']['items']['controls'][t].value=true 
                    this.form.value.lists[i].items[t]=true;
                    } 
                  }
                }
              }
            }
            else { 
              if(this.observable_lists[i]?.client_selected_items_in_cart?.length!=0 && this.detail_lists[i]?.items?.length!=0) {
                for (let t = 0; t < this.detail_lists[i]?.items?.length; t++) {
                  for (let j = 0; j < this.observable_lists[i]?.client_selected_items_in_cart?.length; j++) {
                    if ( this.detail_lists[i]?.items[t]?.id == this.observable_lists[i]?.client_selected_items_in_cart[j]?.id) {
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
  // radioValue(parent_index:any , child_index:any ) {  // radio button behaviour
  //   this.form.value.lists[parent_index].radios.forEach((element:any ,index:any) => {
  //     if (child_index!=index) {
  //       this.form.value.lists[parent_index].radios[index]=false;
  //       this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][index].value=false 
       
  //    }else {
  //      this.form.value.lists[parent_index].radios[index]=true;
  //     this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][index].value=true 
  //    }
  //   });  
  //   console.log("this.form.value.lists[parent_index].radiosthis.form.value.lists[parent_index].radios",this.form.value.lists[parent_index].radios)
  //   this.checkValue()
  // }

  radioValue(parent_index: number, child_index: number) { // radio button with checkbox behaviour
    const radiosArray = this.f['lists']['controls'][parent_index]['controls']['radios'] as FormArray;
  
    const isSelected = radiosArray.at(child_index).value === true;
  
    // remove selected element
    if (isSelected) {
      radiosArray.at(child_index).patchValue(false);
      this.form.value.lists[parent_index].radios[child_index] = false;
    } else {
      // remove all selected elements
      radiosArray.controls.forEach((control, index) => {
        control.patchValue(false);
        this.form.value.lists[parent_index].radios[index] = false;
      });
      // select current element
      radiosArray.at(child_index).patchValue(true);
      this.form.value.lists[parent_index].radios[child_index] = true;
    }
    this.checkValue()
  }

  list_name:any = []
  soft_prices:any=[];
  // checkValue() {
  //   this.selected_checks=[]
  //   this.selected_radios = [];
  //   this.list_name=[]
  //   this.soft_prices=[];
  //   if(this.form.value?.lists.length!=0) {
  //     this.form.value?.lists.forEach((list:any ,i:any ) => { 
  //       list.items.forEach((item:any , e:any)=>{
  //         if(item==true) {
  //           this.selected_checks.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
          
  //           this.list_name.push(this.detail_lists[i]?.items[e]?.name)
  //           this.soft_prices.push(this.detail_lists[i]?.items[e]?.price)
  //         }else {
  //           console.log("check item")
  //         }
  //       })

  //       list.radios.forEach((rad:any , e:any)=>{
  //         if(rad==true) {
  //           this.selected_radios.push({list:this.detail_lists[i]?.id,items:this.detail_lists[i]?.items[e]?.id})
           
  //           this.list_name.push(this.detail_lists[i]?.items[e]?.name)
  //           this.soft_prices.push(Number(this.detail_lists[i]?.items[e]?.price))
  //         }else {
  //           console.log("radio item")
  //         }
  //       })
  //     })
  //     this.choices = [...this.selected_checks , ...this.selected_radios] // collect radio and check value in one array 
  //     let form:any ;
  //     if(this.choices.length!=0) {
  //      this.selected_list_items_ids=this.convertArrayOfObjToStr(this.choices) // send to api 
  //       let lists = this.storedLists.map((x:any) =>  x.list ); //get list ids
  //       let simpleArray:any = lists.filter((element:any, i:any) => i === lists.indexOf(element)); // remove redundant from list ids
  //       this.selected_list_ids = simpleArray.join(','); // send to api 
  //       this.item_in_cart=false ;
  //      // console.log("SSASADSAD",this.item_in_cart)
  //       switch(this.type) {
  //         case 'product': {
  //           form = {
  //              product_selected_list_ids :this.selected_list_ids ,
  //              product_selected_list_items_ids :this.selected_list_items_ids ,
  //            }
  //           this.cart.setRefreshSelectedList({list:form , in_cart:this.item_in_cart , id:this.data?.data[0]?.product_id})
  //           break ;
  //         }
  //         case 'service':{
  //            form = {
  //              service_selected_list_ids :this.selected_list_ids ,
  //              service_selected_list_items_ids :this.selected_list_items_ids ,
  //            }
  //           sessionStorage.setItem("soft_service_id",this.data?.data[0]?.service_id)
  //           sessionStorage.setItem("soft_list_names",JSON.stringify(this.list_name))
  //           sessionStorage.setItem("soft_list_prices",JSON.stringify(this.soft_prices))
  //           sessionStorage.setItem("soft_list_ids",JSON.stringify(form))
  //           this.cart.setRefreshSelectedList({list:form , in_cart:this.item_in_cart  , id:this.data?.data[0]?.service_id})
  //           break ;
  //         }
  //       }
  //       console.log("soft_prices",this.soft_prices)
  //     }
  //     else {
  //       form = {} 
  //       this.public_service.setCount(0)
  //       this.cart.setRefreshSelectedList({list:{} , in_cart:this.item_in_cart, id:(this.type=='product') ? this.data?.data[0]?.product_id : this.data?.data[0]?.service_id })
  //     }
  //   }
  // }

  // checkValue() {
  //   // 1. Reset all selected values
  //   this.selected_checks = [];
  //   this.selected_radios = [];
  //   this.list_name = [];
  //   this.soft_prices = [];
  
  //   // 2. Safeguard: form lists موجودة؟
  //   if (this.form.value?.lists?.length != 0) {
  //     this.form.value.lists.forEach((list: any, i: number) => {
  //       // Process checkboxes
  //       list.items.forEach((item: boolean, j: number) => {
  //         if (item === true) {
  //           const currentItem = this.detail_lists[i]?.items[j];
  //           this.selected_checks.push({
  //             list: this.detail_lists[i]?.id,
  //             items: currentItem?.id
  //           });
  //           this.list_name.push(currentItem?.name);
  //           this.soft_prices.push(currentItem?.price);
  //         }
  //       });
  
  //       // Process radios
  //       list.radios.forEach((rad: boolean, j: number) => {
  //         if (rad === true) {
  //           const currentItem = this.detail_lists[i]?.items[j];
  //           this.selected_radios.push({
  //             list: this.detail_lists[i]?.id,
  //             items: currentItem?.id
  //           });
  //           this.list_name.push(currentItem?.name);
  //           this.soft_prices.push(Number(currentItem?.price));
  //         }
  //       });
  //     });
  
  //     // 3. Combine selections
  //     this.choices = [...this.selected_checks, ...this.selected_radios];
  
  //     // 4. Build form object if choices exist
  //     let form: any = {};
  //     if (this.choices.length !== 0) {
  //       this.selected_list_items_ids = this.convertArrayOfObjToStr(this.choices);
  
  //       const lists = this.choices.map((x: any) => x.list);
  //       const uniqueListIds = [...new Set(lists)];
  //       this.selected_list_ids = uniqueListIds.join(',');
  
  //       switch (this.type) {
  //         case 'product': {
  //           form = {
  //             product_selected_list_ids: this.selected_list_ids,
  //             product_selected_list_items_ids: this.selected_list_items_ids
  //           };
  //           break;
  //         }
  //         case 'service': {
  //           form = {
  //             service_selected_list_ids: this.selected_list_ids,
  //             service_selected_list_items_ids: this.selected_list_items_ids
  //           };
  //           sessionStorage.setItem('soft_service_id', this.data?.data[0]?.service_id);
  //           sessionStorage.setItem('soft_list_names', JSON.stringify(this.list_name));
  //           sessionStorage.setItem('soft_list_prices', JSON.stringify(this.soft_prices));
  //           sessionStorage.setItem('soft_list_ids', JSON.stringify(form));
  //           break;
  //         }
  //       }
  
  //       this.item_in_cart = false;
  //       this.cart.setRefreshSelectedList({
  //         list: form,
  //         in_cart: this.item_in_cart,
  //         id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id']
  //       });
  
       
  //     }
  //     else {
  //       // 5. No choices selected → clear everything
  //       this.public_service.setCount(0);
  //       this.soft_prices=[]
  //       sessionStorage.removeItem("soft_service_id");
  //       sessionStorage.removeItem("soft_list_names");
  //       sessionStorage.removeItem("soft_list_prices");
  //       sessionStorage.removeItem("soft_list_ids");
  
  //       this.cart.setRefreshSelectedList({
  //         list: {},
  //         in_cart: this.item_in_cart,
  //         id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id']
  //       });
  //     }
     
  //     this.public_service.setCount(this.soft_prices.reduce((a:any, b:any) => a + b, this.product_price))
  //    // console.log("soft_prices", this.product_price,this.soft_prices , this.soft_prices.reduce((a:any, b:any) => a + b, this.product_price));
  //   }
  // }
  
  checkValue() {
    this.selected_checks = [];
    this.selected_radios = [];
    this.list_name = [];
    this.soft_prices = [];
  
    const listItemsMap: { [key: string]: string[] } = {};  
  
    if (this.form.value?.lists?.length !== 0) {
      this.form.value.lists.forEach((list: any, i: number) => {
        const detailList = this.detail_lists[i];
        const listId = detailList?.id;
        if (!listId) return;
  
        // Checkbox
        if (list?.items?.length) {
          list.items.forEach((checked: boolean, j: number) => {
            if (checked) {
              const item = detailList.items[j];
              this.selected_checks.push({ list: listId, items: item.id });
              this.list_name.push(item.name);
              this.soft_prices.push(Number(item.price));
  
              if (!listItemsMap[listId]) listItemsMap[listId] = [];
              listItemsMap[listId].push(item.id.toString());
            }
          });
        }
  
        // Radio
        if (list?.radios?.length) {
          list.radios.forEach((selected: boolean, j: number) => {
            if (selected) {
              const item = detailList.items[j];
              this.selected_radios.push({ list: listId, items: item.id });
              this.list_name.push(item.name);
              this.soft_prices.push(Number(item.price));
  
              if (!listItemsMap[listId]) listItemsMap[listId] = [];
              listItemsMap[listId].push(item.id.toString());
            }
          });
        }
      });
      const selectedListIds = Object.keys(listItemsMap);
      const selectedItemsGrouped = selectedListIds.map(id => listItemsMap[id].join(',')).join('|');
  
      this.selected_list_ids = selectedListIds.join(',');
      this.selected_list_items_ids = selectedItemsGrouped;
  
      let form: any = {};
      if (selectedListIds.length) {
        form = this.type === 'product'
          ? {
              product_selected_list_ids: this.selected_list_ids,
              product_selected_list_items_ids: this.selected_list_items_ids
            }
          : {
              service_selected_list_ids: this.selected_list_ids,
              service_selected_list_items_ids: this.selected_list_items_ids
            };
  
        if (this.type === 'service') {
          sessionStorage.setItem('soft_service_id', this.data?.data[0]?.service_id);
          sessionStorage.setItem('soft_list_names', JSON.stringify(this.list_name));
          sessionStorage.setItem('soft_list_prices', JSON.stringify(this.soft_prices));
          sessionStorage.setItem('soft_list_ids', JSON.stringify(form));
        }
  
        this.item_in_cart = false;
        this.cart.setRefreshSelectedList({
          list: form,
          in_cart: this.item_in_cart,
          id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id']
        });
      } else {
        // Reset
        this.public_service.setCount(0);
        this.soft_prices = [];
        sessionStorage.removeItem('soft_service_id');
        sessionStorage.removeItem('soft_list_names');
        sessionStorage.removeItem('soft_list_prices');
        sessionStorage.removeItem('soft_list_ids');
  
        this.cart.setRefreshSelectedList({
          list: {},
          in_cart: this.item_in_cart,
          id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id']
        });
      }
  
      // Count total
      this.public_service.setCount(this.soft_prices.reduce((a: any, b: any) => a + b, this.product_price));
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

  // resetList(parent_index:any) {
  //   (this.f['lists']['controls'][parent_index]['controls']['radios']['controls']).forEach((rad:any , indx:any) => {
  //   this.form.value.lists[parent_index].radios[indx]=false;
  //    this.f['lists']['controls'][parent_index]['controls']['radios']['controls'][indx].patchValue(false)
  //   });
  //   sessionStorage.removeItem("soft_list_names")
  //   sessionStorage.removeItem("soft_list_ids")
  //   this.checkValue();
  // } 
 
}

 