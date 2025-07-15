import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ActivatedRoute } from '@angular/router';
import { timer } from 'rxjs';
import { CartService } from '../../../../services/cart.service';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../../../services/public.service';
import { DetailsService } from '../../../../services/details.service';
 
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

  constructor(private formBuilder:FormBuilder ,private public_service:PublicService ,private service:DetailsService,private cart:CartService  ,private route:ActivatedRoute) {
    this.form = this.formBuilder.group({ 
      service_card_type:['soft_card'] , 
      is_outside_delivery:[0],
      lists: new FormArray([]) 
    })
  }
  observable_lists:any=[];
  product_price:any;
  ngOnInit(): void {
     this.detail_lists=this.data?.data ;
   // console.log("item",this.data ,this.data.cart_item_id ,this.detail_lists)
    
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

    // this.form.patchValue({
    //   service_card_type:'soft_card'
    // })
  }
  
  ngAfterViewInit(){
    this.product_price =this.data.item.price_after_discount ? this.data.item.price_after_discount : this.data.item.price 
    //console.log("product_price", this.product_price )
   if(this.data.item.type=='service') { 
    
    switch(this.data.item.card_type){
      case 'hard_card' :{
        this.public_service.setCount(this.product_price + this.data.item.card_price)
        break;
      } 
      case 'soft_card' : 
      case 'both' : {
      
        this.public_service.setCount(this.product_price)
        break;
      }
    }
  }  
  else {
    this.public_service.setCount(this.product_price)
  }
    
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{  
      this.item_in_cart=res?.in_cart;
      
      if(Object.keys(res?.list).length==0 ) {
        // this.data.in_cart=false ;
        if(this.data.item?.id==res.id){
          this.form.reset()
        }
        
      }
    })
  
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
      this.public_service.setCount(this.soft_prices.reduce((a: any, b: any) => a + b, (this.product_price + (this.data.item.card_price || 0))));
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
 

  changeServiceLocation(event:any){
    if(event.target.value) {}
  }

  changeCardType(event:any){
    this.service.setServiceType({type:event.target.value,price:((event.target.value == 'hard_card') ? (this.data.item.card_price) : 0 )})
    const product_price:number= this.data.item.price_after_discount ?this.data.item.price_after_discount : this.data.item.price 
    if(event.target.value == 'hard_card') {
      this.public_service.setCount(product_price +this.data.item.card_price)
    }else {
      this.public_service.setCount(product_price)
    }
  }
}

 