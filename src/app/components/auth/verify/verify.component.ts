import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxOtpInputComponent, NgxOtpInputComponentOptions } from 'ngx-otp-input';
import { CommonModule } from '@angular/common';
import { timer } from 'rxjs';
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
  // public from:any= this.route.snapshot.paramMap.get('from');
  public otp: any='';
  // public counter : any = {
  //   highest: 23,
  //   current: 23
  // };
  
  constructor(private service: AuthService, private router:Router,private route:ActivatedRoute  ,private toastr: ToastrService  ) {  
  
  } 

  ngOnInit(): void {
  //  Aos.init()  
    
  }

 public counter:any
  ngAfterViewInit() {
    // timer(500).subscribe(()=>{
    //   this.counter = this.time() 
    // })
  
  }

  // countDown(duration:any) {
  //   return interval(1000).pipe(take(duration), map((count:any) => duration - count)).subscribe((timer:any) => {
  //     this.counter.current = --timer
  //   })
  // }
 
  onOtpChange(event:any){
    this.otp= event.join("").toString()
    console.log("onOtpChange",this.otp)
  }

  sendCode(){
    let send_form:any ={
      phone: this.phone,
      account_type:'client'
    }

    this.service.sendOtp(send_form).subscribe((res:any)=>{
      console.log("success" ,res)
      if(res.status==true){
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
  
  confirmCode(){
    console.log("otp",this.otp)
    let send_form:any ={
      phone: this.phone,
      confirm_code:this.otp ,
      account_type:'client'
    }
  
    this.service.confirmOtp(send_form).subscribe((res:any)=>{
      console.log("success" ,res)
      if(res.status==true){
        this.toastr.success(res.message ,'success');
        localStorage.removeItem("session_id")
        this.router.navigate(['/'])
      }
      else {
        this.toastr.error(res?.errors[0],'error');
      }
    },
    (err:any)=>{
      this.toastr.error(err.error.errors[0],'error')
    })
  }
  
 
  // time(){
  //  var timerElement ;
  //   var timeLimitInMinutes = 1.5;
  //   var timeLimitInSeconds = timeLimitInMinutes * 60;
   

  //   function startTimer() {
  //     timeLimitInSeconds--;
  //     var minutes:any = Math.floor(timeLimitInSeconds / 60);
  //     var seconds:any = timeLimitInSeconds % 60;

  //     if (timeLimitInSeconds < 0) {     
  //       clearInterval(timerInterval);
  //       return;
  //     }

  //     if (minutes < 10) {
  //       minutes = '0' + minutes;
  //     }
  //     if (seconds < 10) {
  //       seconds = '0' + seconds;
  //     }

  //     // timerElement.textContent = minutes + ':' + seconds;
  //   //  console.log("timerElement" ,minutes + ':' + seconds);
  //     timerElement=(minutes + ':' + seconds);
  //   }

  //   var timerInterval = setInterval(startTimer, 1000);
    
  //   return  timerElement;
  // } 
  
}
 

 