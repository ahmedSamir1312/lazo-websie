import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
 
import { ToastrService } from 'ngx-toastr';
import {MatSelectModule} from '@angular/material/select';
import { PublicService } from '../../../../services/public.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProfileService } from '../../../../services/profile.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule , FormsModule , ReactiveFormsModule ,ModalModule,TranslateModule, NgSelectModule , RouterModule,MatSelectModule ,MatInputModule,MatFormFieldModule],
  templateUrl: './profile-edit.component.html',
  styleUrl: './profile-edit.component.scss'
})
export class ProfileEditComponent implements OnInit{
 
  public uploded_img:any=[]
  public images:any[] = [];
 
  public cities:any=[];
  public details:any ;
  public form!:FormGroup ;
  submitted:boolean=false;
 
  constructor( private formBuilder:FormBuilder  ,private  modalService: BsModalService,  private service:ProfileService , private public_service:PublicService,private toastr:ToastrService , private router:Router , private route:ActivatedRoute ,private translate:TranslateService) {
    this.form = this.formBuilder.group({ 
     // image:[null,Validators.required],
      name:[null,Validators.required],
      email:[null,[Validators.required,Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/)]],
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

  saveProfile() {
    this.submitted=true;
    this.service.editProfile(this.form.value).subscribe((res:any)=>{
      if(res?.status) {
      //  this.toastr.success(res?.message ,'Success');
        this.router.navigate(['/profile'])
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
    },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error'); 
    })
  }

  profileDetails() {
    this.route.data.subscribe((res:any)=>{ 
      this.details=res?.data?.data
     // console.log("profileDetails",this.details)
     // this.images.push(this.details?.imagePath)
      this.form.patchValue({
       // image: this.details?.imagePath,
        name: this.details?.name ,
        email: this.details?.email ,
        city_id:  this.details?.city?.id , 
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
    //     city_id:  this.details?.city?.id , 
    //   })
    // })
  }
 
  // onProfileChange(event:any) {
   
  //   if(event.target.files[0]?.size<=600000) {
  //     this.uploded_img=[]
  //     this.uploded_img.push(event.target.files[0])
  //     if (event.target.files && event.target.files[0]) {
  //       var filesAmount = event.target.files.length;
  //       for (let i = 0; i < filesAmount; i++) {
  //         var reader = new FileReader();
  //        reader.onload = (event:any) => {
  //           this.images.push(event.target.result);
  //         }
  //         reader.readAsDataURL(event.target.files[i]);
  //       }
  //      // console.log("images",this.images)
  //     }
      
  //     this.public_service.uploadFiles(this.uploded_img).subscribe((res:any)=>{
     
  //       if(res.status==true) {
  //       //  this.toastr.success(res.message ,'Success');
  //         this.form.patchValue({
  //           image:res['data'][0]
  //         })
  //       }
  //       else {
  //         this.toastr.error(res?.errors[0],'Error');
  //       }
  //     },
  //     (err:any)=>{
      
  //       this.toastr.error(err.error.errors[0],'Error')
  //     })
  //   } else {
  //     this.toastr.error(this.translate.instant('VALIDATION.IMAGE_SIZE') ,'Error');
  //   }
  // }

  get f():any {
    return this.form.controls;
  }

  modalRef?: BsModalRef;
  openDeleteAccount(template: any){ 
    this.modalRef = this.modalService.show(template);
  }

  deleteAccount() {
    this.service.deleteUserAccount().subscribe((res:any)=>{
       this.toastr.success(res?.message , 'success')
       localStorage.removeItem('current_admin')
       localStorage.removeItem('token')
       this.router.navigate(['/auth'])
       this.modalRef?.hide()
    },(err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error'); 
    })
  }
}
