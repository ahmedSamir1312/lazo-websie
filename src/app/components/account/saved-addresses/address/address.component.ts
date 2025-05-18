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

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [CommonModule ,FormsModule ,ReactiveFormsModule ,MatStepperModule , MapComponent ,NgxIntlTelInputModule],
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
      console.log("selected_countries",this.selected_countries)
    }
   }

  ngOnInit(): void {
      this.form = this.formBuilder.group({
      recipient_name:['',Validators.required],
      intl_phone:['',Validators.required],
      recipient_phone:['',Validators.required],
      recipient_landmark:['',Validators.required],
      recipient_address:['',Validators.required],
      lat:['',Validators.required],
      lng:['',Validators.required],
    })
  }
  
  ngAfterViewInit() {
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
    console.log("FFFFF",this.data)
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
  }
   
  resultData:any
  saveAddress() {
    this.submitted=true
    if(this.f.invalid) {
      return ;
    }

    let form = {
      recipient_name:this.form.value.recipient_name,
      recipient_phone:(this.form.value.recipient_phone).replace(/\s+/g, '').replace(/^0/, ''),
      recipient_landmark:this.form.value.recipient_landmark,
      recipient_address:this.form.value.recipient_address,
      lat:this.form.value.lat,
      lng:this.form.value.lng,
    }
    this.service.addAddress(form).subscribe((res:any)=>{
     this.modalService.hide()
     this.locationEvent.emit({type:this.data?'edit':'add',data:res?.data})
    })

  }
}
