import { CommonModule } from '@angular/common';
import { Component,  ElementRef,  OnInit, ViewChild } from '@angular/core'; // inject, Input, NgZone,
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';
import { CountryISO ,NgxIntlTelInputComponent,NgxIntlTelInputModule } from 'ngx-intl-tel-input'
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import Aos from 'aos';
 
 
@Component({
  selector: 'app-login', 
  standalone: true,
  imports: [CommonModule ,FormsModule,ReactiveFormsModule ,TranslateModule ,RouterModule ,  NgxIntlTelInputModule],
 
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
 
export class LoginComponent implements OnInit {
  CountryISO = CountryISO;
  public submitted = false;
  form!:FormGroup;
  phone:any='';
  itel_phone:any = '';
  country_code:any ='';
  allow:boolean=false
  public path:any='';
 // session_id:any ;
 @ViewChild(NgxIntlTelInputComponent, { static: false }) phoneInputWrapper!: NgxIntlTelInputComponent;
  
  constructor( private service:AuthService, private route:ActivatedRoute ,private router: Router ,private formbuilder:FormBuilder  ,private toastr: ToastrService ,private translate:TranslateService) { //,private translate:TranslateService,private service:AuthenticationService 
    this.route.queryParams.subscribe(params => {
     // console.log("params",params)
      if(params['phone']) {
      
        this.itel_phone = params['phone'];
        this.phone =  this.itel_phone.replace(/\s+/g, '').replace(/^0/, '') ;
        this.country_code = this.itel_phone.replace('+', '') ;
      }
      if(params['path']) {
       this.path=params['path']
      }
    });
    
 
  }
  
  ngOnInit() {
   Aos.init();
    this.form = this.formbuilder.group({
      country_code:['',  Validators.required ],
      phone:['',  Validators.required ],
      intl_phone:['',  Validators.required ],
      // phone:[(this.phone),  Validators.required ], // 9 numbers start with 5    // || '589898989'  // , Validators.pattern("^(5)([0-9]){8}$") 
      // session_id:[this.session_id ? this.session_id : null ] 
    })
  }
  
  // getPhoneNumber(event:any){
  //   this.phone=event.target.value
  // }
 
  // updatePhoneNumber(){
  //   if(this.phone) {
  //     this.router.navigate([], { 
  //       relativeTo: this.route, 
  //       queryParams: { phone:this.form.value.phone},
  //       queryParamsHandling: 'merge'
  //     });
  //   }
  // }

  blockInvalidPaste(e: ClipboardEvent) {
    const text = e.clipboardData?.getData('text') ?? '';
    if (/\D/.test(text)) {
      e.preventDefault(); // يمنع اللصق كله
    }
  }
  
  goSignUp() {
    if(this.phone!='' && this.path!='') {
      this.router.navigate(['/auth/signup'], {queryParams: {phone:this.itel_phone ,path:this.path}});  
    }
    else if (this.phone=='' && this.path!='') {
      this.router.navigate(['/auth/signup'], {queryParams: {path:this.path}}); 
    }
    else if (this.phone!='' && this.path=='') {
      this.router.navigate(['/auth/signup'], {queryParams: {phone:this.itel_phone}}); 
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
      country_code:this.form.value.country_code,
      account_type:'client'
    }

    this.service.sendOtp(send_form).subscribe((res:any)=>{
      //console.log("success" ,res)
      if(res?.status && res?.is_exist){
       // this.toastr.success(res.message ,'Success');
       if ( this.path=='') {
        this.router.navigate(['/auth','login',this.form.value.intl_phone?.internationalNumber]) 
       }
       else {
        this.router.navigate(['/auth','login',this.form.value.intl_phone?.internationalNumber], {queryParams: {path:this.path}}); 
       }
       
      }
      else {
        if(res?.errors) {
          this.toastr.error(res?.errors[0],'Error');
        }
        else {
          this.toastr.error(res?.message,'Error');
        }
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })

  }
 
  getPhoneNumber() {
    const dialCode = this.form.value?.intl_phone?.dialCode.replace('+', '');
    const cleanedNumber = this.form.value?.intl_phone?.nationalNumber.replace(/\s+/g, '').replace(/^0/, '');
    this.form.patchValue({
      country_code:dialCode ,
      phone: cleanedNumber
    }) 
   // console.log("form",this.form.value)

    // const input = document.querySelector('ngx-intl-tel-input input');
    //   if (input && this.f['phone_number'].invalid && this.f['phone_number'].touched) {
    //     input.classList.add('is-invalid');
    //   } else {
    //     input?.classList.remove('is-invalid');
    // }
    
  }
}


