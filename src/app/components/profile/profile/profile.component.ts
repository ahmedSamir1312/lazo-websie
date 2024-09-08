import { CommonModule } from '@angular/common';
import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../environments/environment';
import { PublicService } from '../../../services/public.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { RouterModule } from '@angular/router';
import { ProfileService } from '../../../services/profile.service';
import { BsModalRef,  BsModalService,  ModalModule } from 'ngx-bootstrap/modal';
import { VerifyComponent } from '../../auth/verify/verify.component';
 
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule , FormsModule , ReactiveFormsModule , NgSelectModule , RouterModule ,ModalModule ,VerifyComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit{
 
  image_exist:boolean =false ;
  uploded_img:any=[]
  images : any[] = [];
 
  
  details:any;
 
  
   public basic_data:any ;
   form!:FormGroup ;
 
   cities:any=[]
   public modalRef?: BsModalRef;
   public modalRef2?: BsModalRef;
  constructor( private formBuilder:FormBuilder ,public modalService: BsModalService, private authService:AuthService  ,  private service:ProfileService, private public_service:PublicService, private toastr:ToastrService  ) {
    this.form = this.formBuilder.group({ 
      image:[null,Validators.required],
      name:[null,Validators.required],
      email:[null,Validators.required],
      phone:[null,Validators.required],
      edit_phone:[null,[ Validators.required , Validators.pattern("^(5)([0-9]){8}$") ] ],
      city_id:[null,Validators.required],
    }) 
  }

  ngOnInit(): void {
   this.allCities();
   this.profileDetails();
  }

  allCities() {
    this.public_service.allCities().subscribe((res:any)=>{
      this.cities=res['data']
    })
  }
 
  profileDetails() {
    this.service.profile().subscribe((res:any)=>{
      this.details=res?.data;
      console.log(this.details)
      this.images.push(this.details?.imagePath)
      this.form.patchValue({
        image: this.details?.imagePath,
        name: this.details?.name ,
        email: this.details?.email ,
        phone:this.details?.phone ,
        edit_phone:this.details?.phone ,
        city_id:  this.details?.city?.id , 
      })
    })
  }
  
  openEditModel(edit: TemplateRef<void>) {
    this.modalRef = this.modalService.show(edit);
  }

  openVerifyModel(verify: TemplateRef<void>) {
    this.modalRef?.hide();
    this.SendOtp();
    this.modalRef2 = this.modalService.show(verify);
  }


  updateProfilePhone() {
    let form = {phone:this.form.value.edit_phone}
    this.service.editProfile(form).subscribe((res:any)=>{
      if(res?.status) {
        this.toastr.success(res?.message ,'success');
        // this.router.navigate(['/profile'])
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error'); 
    })
  }


  get f():any {return this.form.controls}  

 
  getPhoneValue(event:any){
    this.form.patchValue({
      phone:event.target.value  ,
      edit_phone:event.target.value  
    })
  }

  closeVerify(event:any) {
    if(event==true) {
      this.profileDetails();
      this.modalRef2?.hide() ;
    }
  }

  SendOtp() {
    let send_form:any ={
      phone: this.form.value.edit_phone,
      account_type:'client'
    }

    this.authService.sendOtp(send_form).subscribe((res:any)=>{
      //console.log("success" ,res)
      if(res.status==true){
        this.updateProfilePhone();
        this.toastr.success(res.message ,'success');
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },
    (err:any)=>{
      this.toastr.error(err.error.errors[0],'error')
    })

  }
 
}
