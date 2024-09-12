import { Component, OnInit , inject, NgZone, input, Input, Output, EventEmitter  } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxOtpInputComponent, NgxOtpInputComponentOptions } from 'ngx-otp-input';
import { CommonModule } from '@angular/common';
import { map, Subject, takeUntil, takeWhile, timer } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
 
//import { interval, map, Subscription, take, timer } from 'rxjs';
 

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [ RouterModule, CommonModule, NgxOtpInputComponent  ],
  templateUrl: './verify.component.html',
  styleUrl: './verify.component.scss'
})
export class VerifyComponent implements OnInit  {
  public otpOptions: NgxOtpInputComponentOptions ={otpLength	:4 ,autoFocus :true ,showBlinkingCursor:false  }
  public phone:any =  this.route.snapshot.params['phone']
  public from:any =  this.route.snapshot.params['from']
  public otp: any='';
  session_id:any;
  public onDestroy = new Subject<any>();
  timeRemaining :any;
  @Input('data') data:any; 
  @Output() verify = new EventEmitter<any>();
 
  verify_profile:boolean=false;
  constructor(private zone:NgZone ,private service: AuthService, private router:Router,private route:ActivatedRoute  ,private toastr: ToastrService  ) {  
    this.session_id =  localStorage.getItem("session_id")  || null
    this.zone.run(() => { this.timeRemaining  =timer(0, 500).pipe(map((n )=> (150 - n) * 500 ) ,takeUntil(this.onDestroy), takeWhile((n: number) =>n>= 0)) })  
  } 

  ngOnInit(): void {
  //  Aos.init()  
    if(this.data) {
      console.log( 'verify')
      this.verify_profile=true;
      this.phone=this.data?.phone
    }
  }    
 
  ngOnDestroy() {
    this.onDestroy.unsubscribe();
  }

  onOtpChange(event:any){
    this.otp= event.join("").toString()
    //console.log("onOtpChange",this.otp)
  }

  sendCode(){
    let send_form:any ={
      phone: this.phone,
      account_type:'client'
    }
 
    this.service.sendOtp(send_form).subscribe((res:any)=>{
     // console.log("success" ,res)
      if(res.status==true){
        this.toastr.success(res.message ,'success');
        this.zone.run(() => { this.timeRemaining  =timer(0, 500).pipe(map((n:any) =>  (75- n) * 1000 ) ,takeUntil( this.onDestroy ),takeWhile((n: number) => n >= 0 ) )  })  
      
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },
    (err:any)=>{
      this.toastr.error(err.error.errors[0],'error')
    })
  
  } 
  
  confirmCode(){
   // console.log("otp",this.otp)
    let send_form:any ={
      phone: this.phone,
      confirm_code:this.otp ,
      account_type:'client'
    }
  
    this.service.confirmOtp(send_form).subscribe((res:any)=>{
     // console.log("success" ,res)
      if(res.status==true){
      //  this.toastr.success(res.message ,'success');
        if(!this.verify_profile) {
            // localStorage.removeItem("session_id")
            if(this.from == 'login') {
              this.login();
            } 
            else {
              this.signup();
            }
         }
         else {
          this.verify.emit(res?.status);
         }
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error')
    })
  }


  login() {

    let form = {
      phone:this.phone,
      session_id:this.session_id ? this.session_id : null
    }

    this.service.login(form).subscribe((res:any)=>{
      if(res?.status) {
        this.toastr.success(res?.message ,'success');
        localStorage.setItem("token",res?.data?.access_token) 
        // localStorage.setItem("current_admin",JSON.stringify(res?.data)) 
        localStorage.removeItem("session_id") 
        this.router.navigate(['/'])
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'error')
    })
 
  }


  signup() { 
    let signupForm:any =JSON.parse(sessionStorage.getItem('signup_form')|| '{}')
    let form = {
      ...signupForm,
      session_id:this.session_id ? this.session_id : null
    }

    this.service.signup(form).subscribe((res:any)=>{

      if(res?.status) {
        this.toastr.success(res?.message ,'success');
        localStorage.setItem("token",res?.data?.access_token) 
        // localStorage.setItem("current_admin",JSON.stringify(res?.data)) 
        localStorage.removeItem("session_id") 
        sessionStorage.removeItem("signup_form") 
        this.router.navigate(['/'])
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }

    },
    (err:any)=>{
       this.toastr.error(err?.error?.errors[0],'error')
    })

  }

  
}
 

 