import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
  selected_radios:any=[]
  list_name:any = []
  soft_prices:any=[];
  observable_lists:any=[];
  product_price:any;
  is_edit:boolean=false
  constructor(private formBuilder:FormBuilder ,private public_service:PublicService ,private service:DetailsService,private cart:CartService  ,private route:ActivatedRoute) {
   
    this.route.queryParams.subscribe(params => {
     if( params['quantity']) {
      this.is_edit =true
     }
    
    });

    this.form = this.formBuilder.group({ 
      service_card_type:['soft_card'] , 
      is_outside_delivery:[0],
      lists: new FormArray([]) 
    })
  }
  
  ngOnInit(): void {
    setTimeout(() => {
      this.form.patchValue({
        service_card_type: (this.is_edit && this.data?.item?.card_type && this.type=='service' ) ? ((this.data?.item?.card_type == 'both' ? 'hard_card':this.data?.item?.card_type)) : 'soft_card',
        is_outside_delivery: ((this.is_edit && this.data?.item?.is_service_deliverable_outside_store && this.type=='service' ) ? Number(this.data?.item?.is_service_deliverable_outside_store) : 0)
      });
    },100);
    //console.log("is_service_deliverable_outside_store", (this.data ))
     this.detail_lists=this.data?.data ;
   // console.log("item",this.data ,this.data.cart_item_id ,this.detail_lists)
    this.service.setServiceLocation({type:0 ,price:Number(this.data.item?.delivery_price ? this.data.item?.delivery_price: 0)})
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

   
  }
  
  ngAfterViewInit(){
    this.product_price =this.data.item.price_after_discount ? this.data.item.price_after_discount : this.data.item.price 
    // console.log("product_price", this.product_price )
   
   if(this.type=='service') { 
    // console.log("card_type",this.data.item.card_type)
    switch(this.data.item.card_type){ 
      case 'hard_card' :{
        this.public_service.setCount(this.product_price + this.data.item.card_price)
        this.service.setServiceType({type:'hard_card',price: (this.data.item.card_price ? this.data.item.card_price : 0) })
        break;
      } 
      case 'soft_card' : 
      case 'both' : {
        this.service.setServiceType({type:'soft_card',price:  0 })
        this.public_service.setCount(this.product_price)
        break;
      }
    }
   }  
   else {
    this.public_service.setCount(this.product_price)
   }
 
    this.cart.getRefreshSelectedList().subscribe((res:any)=>{  //here last
      this.item_in_cart=res?.in_cart;
      
      // if(Object.keys(res?.list).length==0 ) {
      //   // this.data.in_cart=false ;
      //   if(this.data.item?.id==res.id){
      //     this.form.reset()
      //   }
      // }
    })
   
    timer(500).subscribe(() => {
      if (this.item_in_cart == true) {
        if (this.detail_lists && this.detail_lists.length != 0) {
          for (let i = 0; i < this.detail_lists.length; i++) {
            const detailList = this.detail_lists[i];
            const selectedItems = this.observable_lists[i]?.client_selected_items_in_cart || [];
    
            if (detailList?.is_multi_selectable == '1') {
              
              for (let t = 0; t < detailList.items.length; t++) {
                const item = detailList.items[t];
                const isChecked = selectedItems.some((s: any) => s.id === item.id);
                const checkboxControl = this.f['lists']['controls'][i]['controls']['items']['controls'][t];
                if (checkboxControl) {
                  checkboxControl.setValue(isChecked, { emitEvent: false });
                }
              }
            } else {
              
              for (let t = 0; t < detailList.items.length; t++) {
                const item = detailList.items[t];
                const isChecked = selectedItems.some((s: any) => s.id === item.id);
                const radioControl = this.f['lists']['controls'][i]['controls']['radios']['controls'][t];
                if (radioControl) {
                  radioControl.setValue(isChecked, { emitEvent: false });
                }
              }
            }
          }
     
          this.checkValue();
        }

        // if (this.detail_lists.is_service_deliverable_outside_store == '1') {
        //   // setTimeout(() => {
        //   this.form.patchValue({
        //     is_outside_delivery:1
        //   })
        // // },100)
        // }
      }
    });
    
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
   
 updateIsOutsideDelivery() {
  const isOutside = Number(this.form.value.is_outside_delivery) === 1;
  const deliveryPrice = isOutside ? Number(this.data.item?.delivery_price || 0) : 0;

  const basePrice = Number(this.product_price || 0);
  const cardPrice = this.form.value.service_card_type === 'hard_card'
    ? Number(this.data.item?.card_price || 0)
    : 0;

  const listTotal = this.soft_prices.reduce((sum: any, val: any) => sum + Number(val), 0);

  const total = basePrice + cardPrice + listTotal + deliveryPrice;

  this.public_service.setCount(total);
  this.service.setServiceType({type:this.form.value.service_card_type,price:((this.form.value.service_card_type == 'hard_card') ? (this.data.item.card_price) : 0 )})
  this.service.setServiceLocation({type:this.form.value.is_outside_delivery ,price:deliveryPrice})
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
 
  changeServiceLocation(event:any){
    if(event.target.value) {}
  }

  // changeCardType(event:any){
  //   this.service.setServiceType({type:event.target.value,price:((event.target.value == 'hard_card') ? (this.data.item.card_price) : 0 )})
  //   const product_price:number= this.data.item.price_after_discount ?this.data.item.price_after_discount : this.data.item.price 
  //   if(event.target.value == 'hard_card') {
  //     this.public_service.setCount(product_price +this.data.item.card_price)
  //   }else {
  //     this.public_service.setCount(product_price)
  //   }
  // }
 
  radioValue(parentIndex: number, childIndex: number) {
    const radiosControl = this.f['lists']['controls'][parentIndex]['controls']['radios'] as FormArray;
    const currentValue = radiosControl.at(childIndex).value;
  
    if (currentValue === true) {
      radiosControl.at(childIndex).setValue(false, { emitEvent: false });
    } else {
      radiosControl.controls.forEach(ctrl => {
        ctrl.setValue(false, { emitEvent: false });
      });
      radiosControl.at(childIndex).setValue(true, { emitEvent: false });
    }
  
    this.checkValue();
  }
 
  // checkValue() {
  //   this.selected_radios = [];
  //   this.selected_checks = [];
  //   this.soft_prices = [];
  
  //   const listsControls = this.f.lists.controls as FormGroup[];
  
  //   listsControls.forEach((listControl, listIndex) => {
  //     const detailList = this.detail_lists[listIndex];
  //     if (!detailList) return;
  
  //     // checkboxes
  //     const itemsControls = listControl.get('items') as FormArray;
  //     const items = itemsControls?.controls.map(c => c.value) || [];
  
  //     items.forEach((isChecked: boolean, itemIndex: number) => {
  //       if (isChecked) {
  //         const item = detailList.items[itemIndex];
  //         if (item) {
  //           this.selected_checks.push({ list: detailList.id, items: item.id });
  //           this.soft_prices.push(Number(item.price));
  //         }
  //       }
  //     });
  
  //     // radios
  //     const radiosControls = listControl.get('radios') as FormArray;
  //     const radios = radiosControls?.controls.map(c => c.value) || [];
  
  //     radios.forEach((isSelected: boolean, itemIndex: number) => {
  //       if (isSelected) {
  //         const item = detailList.items[itemIndex];
  //         if (item) {
  //           this.selected_radios.push({ list: detailList.id, items: item.id });
  //           this.soft_prices.push(Number(item.price));
  //         }
  //       }
  //     });
  //   });
  
  //  // total
  //   const basePrice = Number(this.product_price || 0);
  //   const cardPrice = this.form.value.service_card_type === 'hard_card'
  //     ? Number(this.data.item?.card_price || 0)
  //     : 0;
  
  //   const deliveryPrice = this.form.value.is_outside_delivery == 1
  //     ? Number(this.data.item?.delivery_price || 0)
  //     : 0;
  
  //   const listTotal = this.soft_prices.reduce((a: number, b: number) => a + b, 0);
  //   const total = basePrice + cardPrice + deliveryPrice + listTotal;
  
  //   this.public_service.setCount(total);
  // }
 
  checkValue() {
    this.selected_radios = [];
    this.selected_checks = [];
    this.soft_prices = [];
    this.list_name = [];
  
    const listsControls = this.f.lists.controls as FormGroup[];
  
    listsControls.forEach((listControl, listIndex) => {
      const detailList = this.detail_lists[listIndex];
      if (!detailList) return;
  
      const itemsControls = listControl.get('items') as FormArray;
      const radiosControls = listControl.get('radios') as FormArray;
  
      const items = itemsControls?.controls.map(c => c.value) || [];
      const radios = radiosControls?.controls.map(c => c.value) || [];
  
      // ✅ Checkboxes
      items.forEach((isChecked: boolean, itemIndex: number) => {
        const item = detailList.items[itemIndex];
        if (isChecked && item) {
          this.selected_checks.push({ list: detailList.id, items: item.id });
          this.list_name.push(item.name);
          this.soft_prices.push(Number(item.price));
        }
      });
  
      // ✅ Radios
      radios.forEach((isSelected: boolean, itemIndex: number) => {
        const item = detailList.items[itemIndex];
        if (isSelected && item) {
          this.selected_radios.push({ list: detailList.id, items: item.id });
          this.list_name.push(item.name);
          this.soft_prices.push(Number(item.price));
        }
      });
    });
  
    // ✅ دمج checkboxes + radios
    this.choices = [...this.selected_checks, ...this.selected_radios];
  
    if (this.choices.length > 0) {
      // ✅ تجميع العناصر بنفس التنسيق المطلوب
      const groupedItems: { [key: string]: string[] } = {};
  
      this.choices.forEach((choice: any) => {
        if (!groupedItems[choice.list]) {
          groupedItems[choice.list] = [];
        }
        groupedItems[choice.list].push(choice.items);
      });
  
      const uniqueListIds  = [...new Set(this.choices.map((c: any) => c.list))];
      this.selected_list_ids = uniqueListIds.join(',');
  
      this.selected_list_items_ids = uniqueListIds
        .map((listId:any) => groupedItems[listId].join(','))
        .join('|');
  
      const form = this.type === 'product'
        ? {
            product_selected_list_ids: this.selected_list_ids,
            product_selected_list_items_ids: this.selected_list_items_ids,
          }
        : {
            service_selected_list_ids: this.selected_list_ids,
            service_selected_list_items_ids: this.selected_list_items_ids,
            ...(this.data.item.is_service_deliverable_outside_store == 1 
            ? { is_outside_delivery: this.form.value.is_outside_delivery }
            : {})
          };
       console.log("item_listitem_listitem_listitem_listitem_list", (this.data.item.is_service_deliverable_outside_store )  )
    
      if (this.type === 'service') {
        sessionStorage.setItem('soft_list_names', JSON.stringify(this.list_name));
        sessionStorage.setItem('soft_list_prices', JSON.stringify(this.soft_prices));
        sessionStorage.setItem('soft_list_ids', JSON.stringify(form));
      }
  
      this.cart.setRefreshSelectedList({
        list: form,
        in_cart: this.item_in_cart,
        id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id'],
      });
    } else {
      this.cart.setRefreshSelectedList({
        list: {},
        in_cart: this.item_in_cart,
        id: this.data?.data[0]?.[this.type === 'product' ? 'product_id' : 'service_id'],
      });
    }
  
    // ✅ Final total
    const basePrice = Number(this.product_price || 0);
    const cardPrice = this.form.value.service_card_type === 'hard_card'
      ? Number(this.data.item?.card_price || 0)
      : 0;
    const deliveryPrice = this.form.value.is_outside_delivery == 1
      ? Number(this.data.item?.delivery_price || 0)
      : 0;
    const listTotal = this.soft_prices.reduce((a: number, b: number) => a + b, 0);
    const total = basePrice + cardPrice + deliveryPrice + listTotal;
  
    this.public_service.setCount(total);
  }
  
  
  
}

 