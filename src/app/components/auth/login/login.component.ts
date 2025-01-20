import { CommonModule } from '@angular/common';
import { Component,  OnInit } from '@angular/core'; // inject, Input, NgZone,
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';
import Aos from 'aos';
 
import {  TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login', 
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule ,TranslateModule ,RouterModule ,CommonModule ],
 
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
 
export class LoginComponent implements OnInit {
  public submitted = false;
  form!:FormGroup;
  phone:any='';
  // session_id:any ;
  allow:boolean=false
  public path:any='';
  constructor( private service:AuthService, private route:ActivatedRoute ,private router: Router ,private formbuilder:FormBuilder  ,private toastr: ToastrService ,private translate:TranslateService) { //,private translate:TranslateService,private service:AuthenticationService 
    this.route.queryParams.subscribe(params => {
     // console.log("params",params)
      if(params['phone']) {
        this.phone = params['phone']
      }
      if(params['path']) {
       this.path=params['path']
      }
    });
    
  // afterNextRender(() => {
      // this.session_id =  localStorage.getItem("session_id")  
   // })
  // console.log("LOGIN",this.translate.instant('LOGIN.WELCOME_MESSAGE'))
  }
  
  ngOnInit() {
   Aos.init();
    this.form = this.formbuilder.group({
      phone:[(this.phone),[ Validators.required , Validators.pattern("^(5)([0-9]){8}$") ] ], // 9 numbers start with 5    // || '589898989'
      // session_id:[this.session_id ? this.session_id : null ] 
    })
 
  }
  
  getPhoneNumber(event:any){
    this.phone=event.target.value
  }
 
  updatePhoneNumber(){
    if(this.phone) {
      this.router.navigate([], { 
        relativeTo: this.route, 
        queryParams: { phone:this.form.value.phone},
        queryParamsHandling: 'merge'
      });
    }
  }

  goSignUp() {
    if(this.phone!='' && this.path!='') {
      this.router.navigate(['/auth/signup'], {queryParams: {phone:this.phone ,path:this.path}});  
    }
    else if (this.phone=='' && this.path!='') {
      this.router.navigate(['/auth/signup'], {queryParams: {path:this.path}}); 
    }
    else if (this.phone!='' && this.path=='') {
      this.router.navigate(['/auth/signup'], {queryParams: {phone:this.phone}}); 
    }
    else {
      this.router.navigate(['/auth/signup'])
    }
  }
 
  get f():any {return this.form.controls}
 
  // submit(){
  //   this.submitted=true;

  //  // console.log("login",this.form.value)

  //   if(this.form.invalid){
  //     return ;
  //   }
     
  //   this.service.login(this.form.value).subscribe((res:any)=>{
  //     if(res.status == true) {
  //       this.toastr.success(res.message ,'success');
         
  //       if(this.allow) {
  //         localStorage.setItem("token",res?.data?.access_token) 
  //         localStorage.setItem("current_admin",JSON.stringify(res?.data)) 
  //         localStorage.removeItem("session_id") 
  //         this.router.navigate(['/'])
  //       }
  //       else {
  //         this.SendOtp();
  //         this.router.navigate(['/auth/verify',this.form.value.phone])
  //       }
       
  //     }
  //     else {
  //       this.toastr.error(res?.errors[0],'error');
  //     }
  //   },
  //   (err:any)=>{
  //     if(err?.error?.is_verified ==false) {
  //       this.router.navigate(['/auth','login',this.form.value.phone]) 
  //       this.SendOtp();
  //     } else {
  //       this.toastr.error(err.error.errors[0],'error')
  //     }
  //   })
 
  // }

  SendOtp() {

    this.submitted=true;

    if(this.form.invalid){
       return ;
    }

    let send_form:any ={
      phone: this.form.value.phone,
      account_type:'client'
    }

    this.service.sendOtp(send_form).subscribe(
    (res:any)=>{
      //console.log("success" ,res)
      if(res?.status && res?.is_exist){
       // this.toastr.success(res.message ,'Success');
       if ( this.path=='') {
        this.router.navigate(['/auth','login',this.form.value.phone]) 
       }
       else {
        this.router.navigate(['/auth','login',this.form.value.phone], {queryParams: {path:this.path}}); 
       }
       
      }
      else {
        if(res?.errors) {
          this.toastr.error(res?.errors[0],'Error');
        }else {
          this.toastr.error(res?.message,'Error');
        }
       
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })

  }

}


