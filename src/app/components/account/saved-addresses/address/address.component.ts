import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepperModule ,MatStepper} from '@angular/material/stepper';
import { timer } from 'rxjs';
import { MapComponent } from '../../../../shared/map/map.component';
import { CountryISO ,NgxIntlTelInputComponent,NgxIntlTelInputModule } from 'ngx-intl-tel-input'
// import { ProfileComponent } from '../../profile/profile/profile.component';
import { ProfileService } from '../../../../services/profile.service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [CommonModule ,FormsModule ,ReactiveFormsModule ,MatStepperModule ,TranslateModule, MapComponent ,MatInputModule,MatFormFieldModule ,NgxIntlTelInputModule],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent implements OnInit {
  @ViewChild(NgxIntlTelInputComponent, { static: false }) phoneInputWrapper!: NgxIntlTelInputComponent;
  @ViewChild('stepper', { static: false }) public stepper!: MatStepper;
  @Output() locationEvent  = new EventEmitter<any>();
  isLinear = false;
  addresses:any=[] ;
  form!:FormGroup;
  CountryISO = CountryISO;
  submitted:boolean=false
  data:any;
  selected_countries:any
  constructor(private formBuilder:FormBuilder , private service:ProfileService ,public modalService: BsModalService) {
    this.selected_countries =JSON.parse(localStorage.getItem('selected_countries')|| '{}')
    if(Object.keys(this.selected_countries).length!=0) {
      //console.log("selected_countries",this.selected_countries)
    }
   }

  ngOnInit(): void {
      this.form = this.formBuilder.group({
      recipient_name:['',Validators.required],
      intl_phone:['',Validators.required],
      recipient_phone:['',Validators.required],
      recipient_landmark:[''],
      recipient_address:['',Validators.required],
      lat:['',Validators.required],
      lng:['',Validators.required],
    })
  }
  
  ngAfterViewInit() {
    //console.log("this.data",this.data)
   if(this.data) {
      timer(1000).subscribe(()=>{
        this.form.patchValue({
          recipient_name :this.data?.recipient_name ,
          intl_phone : this.data?.recipient_phone ,
          recipient_phone :this.data?.recipient_phone ,
          recipient_landmark :this.data?.recipient_landmark ,
          recipient_address :this.data?.recipient_address ,
          lat:this.data?.lat ,
          lng:this.data?.lng ,
        })
      })
    }
  }

  getUserLocation(event:any ) {
    if(Object.keys(event).length!=0) {
      this.form.patchValue({
        recipient_address:event.location,
        lat:event.lat,
        lng:event.long
      })
      timer(100).subscribe(()=>{
        this.stepper.previous()
      })
    }
  }
  
  get f():any {
    return this.form.controls
  }
 
  getPhoneNumber() {
    this.form.patchValue({
      recipient_phone:this.form.value.intl_phone?.internationalNumber
    }) 
   // console.log("intl_phone",this.form.value.intl_phone)
  }
   
  resultData:any
  saveAddress() {
    this.submitted=true;
    const selected_countries= JSON.parse(localStorage.getItem('selected_countries')||'{}')
  
    if(this.f.invalid) {
      return ;
    }

    let form = {
      recipient_name:this.form.value.recipient_name,
      recipient_phone: (this.form.value.recipient_phone).replace(/^[+0]/, '').replace(/\s+/g, ' ').replace(/^(\d+)\s+(.+)$/, (_:any, code:any, rest:any) => {
        return code + ' ' + rest.replace(/\s+/g, '');  
      }),
      recipient_landmark:this.form.value.recipient_landmark,
      recipient_address:this.form.value.recipient_address,
      lat:this.form.value.lat,
      lng:this.form.value.lng,
      city_id:(Object.keys(selected_countries).length!=0) ? selected_countries?.city_id :null ,
      address_id:null
    }
   
    if(this.data) {
      form.address_id = this.data?.id
      this.service.editAddress(form).subscribe((res:any)=>{
        this.modalService.hide()
        this.locationEvent.emit({type:'edit',data:res?.data})
     })
    }
    else {
      this.service.addAddress(form).subscribe((res:any)=>{
        this.modalService.hide()
        this.locationEvent.emit({type:'add',data:res?.data})
      })
    }
  }
}
