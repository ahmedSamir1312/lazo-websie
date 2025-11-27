import { CommonModule } from '@angular/common';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { NgSelectModule } from '@ng-select/ng-select';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProfileService } from '../../../../services/profile.service';
import { BsModalRef,  BsModalService,  ModalModule } from 'ngx-bootstrap/modal';
import { VerifyComponent } from '../../../auth/verify/verify.component';
import {MatStepper, MatStepperModule} from '@angular/material/stepper';
import { TranslateModule } from '@ngx-translate/core';
import { CountryISO ,NgxIntlTelInputComponent,NgxIntlTelInputModule } from 'ngx-intl-tel-input'
 
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule , NgxIntlTelInputModule, TranslateModule,FormsModule , ReactiveFormsModule , NgSelectModule , RouterModule ,ModalModule ,VerifyComponent ,MatStepperModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit{ 
  CountryISO = CountryISO;
  image_exist:boolean =false ;
  uploded_img:any=[]
  images : any[] = [];
  verify_back:boolean=false;
  details:any;
  public basic_data:any ;
  form!:FormGroup ;
  // cities:any=[];
  public modalRef?: BsModalRef;
  @ViewChild(MatStepper) stepper!: MatStepper;
   constructor( private formBuilder:FormBuilder ,public modalService: BsModalService, private authService:AuthService ,  private service:ProfileService,  private toastr:ToastrService ,private route:ActivatedRoute ) {
    this.form = this.formBuilder.group({ 
    //  image:[null,Validators.required],
      name:[null,Validators.required],
      email:[null,Validators.required],
      phone:[null,Validators.required],
      edit_phone:[null, Validators.required   ], //,[  Validators.pattern("^(5)([0-9]){8}$") ]
      city_id:[null,Validators.required],
    }) 
  }

  ngOnInit(): void {
  //  this.allCities();
  this.profileDetails();
  }

  // allCities() {
  //   this.public_service.allCities().subscribe((res:any)=>{
  //     this.cities=res['data']
  //   })
  // }
 

  profileDetails() {
    this.route.data.subscribe((res:any)=>{ 
      this.details=res?.data?.data
 
     // this.images.push(this.details?.imagePath)
      this.form.patchValue({
        //image: this.details?.imagePath,
        name: this.details?.name ,
        email: this.details?.email ,
        phone:this.details?.phone ,
        // edit_phone:this.details?.phone ,
        city_id: this.details?.city?.name , 
      })
    })

    // this.service.profile().subscribe((res:any)=>{
    //   this.details=res?.data;
    //   console.log(this.details)
    //   this.images.push(this.details?.imagePath)
    //   this.form.patchValue({
    //     image: this.details?.imagePath,
    //     name: this.details?.name ,
    //     email: this.details?.email ,
    //     phone:this.details?.phone ,
    //     edit_phone:this.details?.phone ,
    //     city_id:  this.details?.city?.name , 
    //   })
    // })
  }
  
  openEditModel(edit: TemplateRef<void>) {
    this.modalRef = this.modalService.show(edit, {class:'modal-dialog-centered'});
  }

  // openVerifyModel(verify: TemplateRef<void>) {
  //   this.modalRef?.hide();
  //   this.SendOtp();
  //   this.modalRef2 = this.modalService.show(verify);
  // }


  updateProfilePhone(stepper:MatStepper) {
     const phone = this.form.value.edit_phone.internationalNumber.replace('+', '')?.split(' ')?.slice(1)?.join('');
     const country_code = this.form.value.edit_phone.internationalNumber.replace('+', '')?.split(' ')[0] ;
     console.log("updateProfilePhone" ,this.form.value.edit_phone)//,phone , country_code)
     let form = { 
      country_code:country_code ,
      phone: phone
     } 

    this.service.editProfile(form).subscribe((res:any)=>{
     if(res?.status) {
      this.details.phone=this.form.value.edit_phone?.internationalNumber
      //   if(!this.is_confirmed) {
          // this.SendOtp(stepper);
      //     this.form.patchValue({
      //       phone:res?.data?.client?.phone ,
      //       edit_phone:res?.data?.client?.phone ,
      //     })  
      //   }
      
      //  // this.toastr.success(res?.message ,'Success');
      //   stepper.next();
      //   // this.router.navigate(['/profile'])
       }
     // else {
      //   this.toastr.error(res?.errors[0],'Error');
      // }
   },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error'); 
    })
  }
 
  get f():any {return this.form.controls}  
 
  
  getPhoneValue(event:any){
    this.form.patchValue({
      phone:event.target.value  ,
      edit_phone:event.target.value  
    })
  }
   
  is_confirmed:boolean=false
  closeVerify(event:any) {
    if(event==true) {
      this.is_confirmed=true
      this.updateProfilePhone(this.stepper); 
      this.modalService.hide() ;
       
    }
  }
  blockInvalidPaste(e: ClipboardEvent) {
    const text = e.clipboardData?.getData('text') ?? '';
    if (/\D/.test(text)) {
      e.preventDefault(); // يمنع اللصق كله
    }
  }

  SendOtp(stepper:MatStepper) {
    // let send_form:any ={
    //   phone: this.form.value.edit_phone, this.itel_phone.replace(/\s+/g, '').replace(/^0/, '')
    //   account_type:'client' 
    // }
  
    let send_form:any ={
      phone:(this.form.value.edit_phone?.internationalNumber).replace('+', '').split(' ').slice(1).join(''), 
      country_code:(this.form.value.edit_phone?.internationalNumber).replace('+', '').split(' ')[0],
      account_type:'client'
    }
    this.authService.sendOtp(send_form).subscribe((res:any)=>{
      //console.log("success" ,res)
      if(res.status&&res?.is_exist==false){
        // this.updateProfilePhone();
        stepper?.next();
      // this.toastr.success(res.message ,'Success');
      }
      else {
       if(res?.errors) { 
          this.toastr.error(res?.errors[0],'Error');
        }else {
          this.toastr.success(res?.message,'Success');
        }
       
      }
    },
    (err:any)=>{
      this.toastr.error(err.error.errors[0],'Error')
    })

  }
 
}
