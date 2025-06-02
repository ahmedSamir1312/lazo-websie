import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProfileService } from '../../../../services/profile.service';
import { AddressComponent } from '../address/address.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { TranslateModule } from '@ngx-translate/core';
 
@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [CommonModule , RouterModule , TranslateModule], 
  templateUrl: './addresses.component.html',
  styleUrl: './addresses.component.scss'
})
export class AddressesComponent implements OnInit {
  modalRef!: BsModalRef;
  addresses:any=[];
  city_name:any;
  constructor(private service:ProfileService ,public modalService: BsModalService) {
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
    if(Object.keys(selected_countries).length!=0) {
      this.city_name=selected_countries?.name
    }
  }

  ngOnInit(): void {
    this.allAddresses();
    
  }

  allAddresses() {
    this.service.showAddresses().subscribe((res:any)=>{
      this.addresses=res['data']
      //console.log("showAddresses",res['data'])
    })
  }

  openAddress() {
    this.modalRef =this.modalService.show(AddressComponent, {class:'modal-lg'});
      this.modalRef.content.locationEvent.subscribe((data: any) => {
        if(data?.type=='add') {
          this.addresses.push(data?.data)
          //console.log("add addresses", this.addresses );
        }
     
    }); 
  }
 
  updateAddress(address:any) {
   const initialState:any = {
      data : address 
    };
    
    this.modalRef =this.modalService.show(AddressComponent, {initialState ,class:'modal-lg'});
      this.modalRef.content.locationEvent.subscribe((data: any) => {
         if(data?.type=='edit') {
          //   this.service.editAddress(address).subscribe((res:any)=>{ 
            this.addresses = this.addresses.map((element: any) => {
              if (element.id == address?.id) {
                return { ...data?.data }; 
              }
              return element;  
            });
        //  })
            //console.log("edit addresses", data ,this.addresses );
        }
      }); 
 
  }

  deleteAddress(address_id:any) {
    this.service.removeAddresses(address_id).subscribe((res:any)=>{ 
      this.addresses=this.addresses.filter((element: any) => element.id != address_id)
      //console.log("Remove Address" ,this.addresses)
   })
  }
} 