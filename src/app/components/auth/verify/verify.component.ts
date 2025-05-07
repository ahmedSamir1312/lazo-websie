import { Component, OnInit , inject, NgZone, input, Input, Output, EventEmitter  } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxOtpInputComponent, NgxOtpInputComponentOptions } from 'ngx-otp-input';
import { CommonModule } from '@angular/common';
import { map, Subject, takeUntil, takeWhile, timer } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import Aos from 'aos';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../../services/public.service';
//import { interval, map, Subscription, take, timer } from 'rxjs';
 

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [ RouterModule, CommonModule, NgxOtpInputComponent ,TranslateModule],
  templateUrl: './verify.component.html',
  styleUrl: './verify.component.scss'
})
export class VerifyComponent implements OnInit  {
  public otpOptions: NgxOtpInputComponentOptions ={otpLength:4 ,autoFocus :true ,showBlinkingCursor:false  }
 
  public itel_phone:any//=(this.route.snapshot.params['phone'])  ;
 
  public phone:any  //= (this.route.snapshot.params['phone'])?.replace('+', '')?.split(' ')?.slice(1)?.join(''); 
  public country_code:any// =(this.route.snapshot.params['phone'])?.replace('+', '')?.split(' ')[0] ;
  public from:any =  this.route.snapshot.params['from']
  public otp: any='';
  session_id:any;
  public onDestroy = new Subject<any>();
  timeRemaining :any;
  @Input('data') data:any; 
  @Output() verify = new EventEmitter<any>();
  public path:any='';
  verify_profile:boolean=false;
  
  constructor(private zone:NgZone ,private service: AuthService, private router:Router,private route:ActivatedRoute  ,private toastr: ToastrService , private public_service:PublicService ) {  
   // console.log("phone_code",this.itel_phone)
    this.session_id =  localStorage.getItem("session_id")  || null
    this.zone.run(() => { this.timeRemaining  =timer(0, 500).pipe(map((n )=> (150 - n) * 500 ) ,takeUntil(this.onDestroy), takeWhile((n: number) =>n>= 0)) })  
   // console.log("phone",this.phone)
    this.route.queryParams.subscribe(params => {
     // console.log("params",params)
      if(params['path']) {
        this.path=params['path']
      }
    });
  } 

  ngOnInit(): void {
    Aos.init();  
    if(this.data) {
     //console.log('verify' ,this.data)
      this.verify_profile=true;
      this.itel_phone=this.data?.phone
      this.phone  = (this.data?.phone)?.replace('+', '')?.split(' ')?.slice(1)?.join(''); 
      this.country_code =(this.data?.phone)?.replace('+', '')?.split(' ')[0] ;
    }
    else {
      this.itel_phone =(this.route.snapshot.params['phone'])  ;
      this.phone  = (this.route.snapshot.params['phone'])?.replace('+', '')?.split(' ')?.slice(1)?.join(''); 
      this.country_code =(this.route.snapshot.params['phone'])?.replace('+', '')?.split(' ')[0] ;
    }
     
  }    
 
  ngOnDestroy() {
    this.onDestroy.unsubscribe();
  }

  onOtpChange(event:any){
    this.otp= event.join("").toString()
    // console.log("onOtpChange", event)
  }

  sendCode(){
    let send_form:any ={
      country_code:this.country_code,
      phone: this.phone,
      account_type:'client'
    }
 
    this.service.sendOtp(send_form).subscribe((res:any)=>{
     // console.log("success" ,res)
      if(res?.status==true){
        this.toastr.success(res?.message ,'Success');
        this.zone.run(() => { this.timeRemaining  =timer(0, 500).pipe(map((n:any) =>  (75- n) * 1000 ) ,takeUntil( this.onDestroy ),takeWhile((n: number) => n >= 0 ) )  })  
      
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })
  
  } 
  
  confirmCode(){
   // console.log("otp",this.otp)
    let send_form:any ={
      country_code:this.country_code,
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
        this.toastr.error(res?.errors[0],'Error');
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })
  }

  login() {
    let form = {
      country_code:this.country_code,
      phone:this.phone,
      session_id:this.session_id ? this.session_id : null
    }

    this.service.login(form).subscribe((res:any)=>{
      if(res?.status) {
        sessionStorage.setItem('cart_count',res?.data?.client?.cart_items_count)
        this.public_service.setCartNotificationRefresh(res?.data?.client?.cart_items_count)
      //  console.log("cart_items_countcart_items_countcart_items_countcart_items_count",res?.data?.client?.cart_items_count)
        localStorage.removeItem('checkout_hard_form')
        localStorage.removeItem('checkout_soft_form')
      //  this.toastr.success(res?.message ,'Success');
        localStorage.setItem("token",res?.data?.access_token) 
        // localStorage.setItem("current_admin",JSON.stringify(res?.data)) 
        localStorage.removeItem("session_id") 
        if(this.path=='') {
          this.router.navigate(['/'])
        }
        else if(this.path=='ready_made') {
          this.router.navigate(['/','ready_made'])
        }
        else if (this.path=='unready_made') {
          this.router.navigate(['/','unready_made'])
        }
        else{
          this.router.navigate(['/','instant'], {queryParams: {id:this.path}})
        }
      }
      else {
        this.toastr.error(res?.errors[0],'Error');
      }
    },
    (err:any)=>{
      this.toastr.error(err?.error?.errors[0],'Error')
    })
  }
 
  signup() { 
    let signupForm:any =JSON.parse(sessionStorage.getItem('signup_form')|| '{}')
    let form = {
      name: signupForm?.name,
      country_code:signupForm?.country_code,
      phone: signupForm?.phone,
      city_id:signupForm?.city_id,
      email: signupForm?.email,
      session_id:this.session_id ? this.session_id : null
    }

    this.service.signup(form).subscribe((res:any)=>{
      localStorage.removeItem('checkout_hard_form')
      localStorage.removeItem('checkout_soft_form')
      if(res?.status) {
       // this.toastr.success(res?.message ,'success');
        localStorage.setItem("token",res?.data?.access_token) 
        // localStorage.setItem("current_admin",JSON.stringify(res?.data)) 
        localStorage.removeItem("session_id") 
        sessionStorage.removeItem("signup_form") 
        // this.router.navigate(['/'])
        if(this.path=='') {
          this.router.navigate(['/'])
        }
        else if(this.path=='ready_made') {
          this.router.navigate(['/','ready_made'])
        }
        else if (this.path=='unready_made') {
          this.router.navigate(['/','unready_made'])
        }
        else{
          this.router.navigate(['/','instant'], {queryParams: {id:this.path}})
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

  back(type:any) {
  switch(type) {
    case 'login': {
      if(this.path=='') { 
        this.router.navigate(['auth']) //, {queryParams: {phone:this.itel_phone}}
      }else {
        this.router.navigate(['auth'], {queryParams: { path: this.path}}) //phone:this.itel_phone , 
      }
   break ;
    }  ;
    case 'signup': {
      if(this.path=='') { 
        this.router.navigate(['/auth/signup'] ) //, {queryParams: {phone:this.itel_phone}}
      }else {
        this.router.navigate(['/auth/signup'], {queryParams: { path: this.path}}) //phone:this.itel_phone ,
      }
     break ;
    } ;
  }
    
  }
}
 

 