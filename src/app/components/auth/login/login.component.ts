import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { interval, map, take, timer } from 'rxjs';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule ,RouterModule ,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  public submitted = false;
  form!:FormGroup;

  pass_type: boolean=false;
 

  second!: boolean;
  hide = true;
  number_rgx:any='^[0-9]*$'
  email_or_phone: any='';
  constructor( private route:ActivatedRoute ,private router: Router ,private formbuilder:FormBuilder  ,private toastr: ToastrService) { //,private service:AuthenticationService 
    this.route.queryParams.subscribe(params => {
      this.email_or_phone = params['email_or_phone']
    });
  }

  ngOnInit() {
    //Aos.init()
    this.form = this.formbuilder.group({
      email_or_phone:[this.email_or_phone,Validators.required],
      password:['',Validators.required]
    })
  }

  get f():any {return this.form.controls}

  addValidEmail(value:any){
    if(!value.match(this.number_rgx)){
      this.f["email_or_phone"].addValidators([Validators.email, Validators.required]);
      this.f["email_or_phone"].updateValueAndValidity();

    }else{
      this.f["email_or_phone"].clearValidators();
      this.f["email_or_phone"].addValidators(Validators.required);
      this.f["email_or_phone"].updateValueAndValidity();
    }
    
  }

  
  
  submit(){
    this.submitted=true

    if(this.form.invalid){return}

      //scenario 1: is_exist = true && is_verified == true => login
     //scenario 2: is_exist = true && is_verified == false => verification - login
     //scenario 3: is_exist = false && is_verified == false => signup -verification -login

    // this.service.login(this.form.value).subscribe((res:any)=>{
    //   if(res.status == true) {
    //     this.toastr.success(res.message ,'success');
    //       if( res.is_verified == true ) { 
    //         this.router.navigate(['/home']) 
    //       }
    //   }
    //   else {
    //     this.toastr.error(res?.errors[0],'error');
    //   }
    // },
    // (err:any)=>{
    //   console.log(err);

    //   this.toastr.error(err.error.errors[0],'error')
    //   if( err.error.is_verified == false )  {
    //     this.router.navigate(['/verify','login',this.form.value.email_or_phone])
    //     let send_form:any ={
    //       email_or_phone: this.form.value.email_or_phone,
    //       account_type:'provider'
    //     }
    //     this.service.sendOtpMessage(send_form).subscribe((res:any)=>{
    //       // console.log("success" ,res)
    //       if(res.status==true){
    //         this.toastr.success(res.message ,'success');
    //       }
    //       else {
    //         this.toastr.error(res?.errors[0],'error');
    //       }
    //     },
    //     (err:any)=>{
    //       this.toastr.error(err.error.errors[0],'error')
    //     })
    //     // this.router.navigate(['/verify' ], { queryParams: { email_or_phone: this.form.value.email_or_phone}})
    //   }
    // })
  }
}


