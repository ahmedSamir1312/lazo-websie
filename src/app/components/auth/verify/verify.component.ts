import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { interval, map, take } from 'rxjs';
import { NgxOtpInputComponent, NgxOtpInputComponentOptions } from 'ngx-otp-input';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [ RouterModule, CommonModule, NgxOtpInputComponent],
  templateUrl: './verify.component.html',
  styleUrl: './verify.component.scss'
})
export class VerifyComponent implements OnInit {
  public otpOptions: NgxOtpInputComponentOptions ={otpLength	:4 ,autoFocus :true ,showBlinkingCursor:false  }
  public email_or_phone:any= this.route.snapshot.paramMap.get('contact');
  public from:any= this.route.snapshot.paramMap.get('from');
  public otp: any='';
  public counter : any = {
    highest: 23,
    current: 23
  };
 
 
 
  constructor(private router: Router,private route:ActivatedRoute  ,private toastr: ToastrService  ) { // ,private service :AppService  ,private authService:AuthenticationService 
  
    // this.route.queryParams.subscribe(params => {
    //   this.email_or_phone = params['email_or_phone'];
    //   this.from = params['from']
    // });
  
    this.countDown(this.counter.highest)
  }

  ngOnInit(): void {
  //  Aos.init()
  }
 
  countDown(duration = this.counter.highest) {
    return interval(1000).pipe(take(duration), map((count:any) => duration - count)).subscribe((timer:any) => {
      this.counter.current = --timer
    })
  }

  onOtpChange(event:any){
    this.otp=event
  }

  sendCode(){
   
  }

  confirmCode(){
   
  }
}
