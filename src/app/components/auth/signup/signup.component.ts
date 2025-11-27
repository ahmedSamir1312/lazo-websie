import { CommonModule } from '@angular/common';
import {  Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { PublicService } from '../../../services/public.service';
import { environment } from '../../../../environments/environment';
import Aos from 'aos';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxIntlTelInputModule ,CountryISO} from 'ngx-intl-tel-input';
 
 
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule, TranslateModule, NgSelectModule  ,RouterModule ,CommonModule ,NgxIntlTelInputModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit {
  CountryISO = CountryISO;
  public submitted = false;
  form!:FormGroup;
  environment=environment.files ;
  uploded_img:any=[]
  image_exist:boolean =false ;
  images : any[] = [];
  cities:any=[];
  phone: any='';
  itel_phone:any ;
  country_code:any;
  // session_id:any ;
  public path:any='';
  constructor( private service:AuthService, private public_service:PublicService,private route:ActivatedRoute ,private router: Router  ,private formbuilder:FormBuilder  ,private toastr: ToastrService ,private translate:TranslateService) { //,private service:AuthenticationService 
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

    // afterNextRender(() => {
    //  this.session_id =  localStorage.getItem("session_id") || null 
    // })
    
    this.form = this.formbuilder.group({
      // image:[null] ,
      name:[null,Validators.required] ,
      country_code:[null,  Validators.required ],
      phone:[ null,  Validators.required ],
      intl_phone:[null, Validators.required ],
      // phone:[(this.phone ? this.phone :null) , [ Validators.required , Validators.pattern("^(5)([0-9]){8}$") ]], // 9 numbers start with 5
      city_id:[null,Validators.required] ,
      email:[null,Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/)] ,
      // session_id:[this.session_id ? this.session_id : null] 
    })
    
   }

  ngOnInit() {
   Aos.init();
   let signupForm =JSON.parse(sessionStorage.getItem('signup_form')|| '{}')
    if(Object.keys(signupForm).length!=0) {
      this.form.patchValue({
        // image: signupForm?.image || null, 
        name: signupForm.name,
        country_code:(signupForm.country_code) ,
        phone:(signupForm.phone) ,
        city_id: signupForm.city_id,
        email: signupForm?.email || null,
      })
    }

    this.allCities();
  }
  
  blockInvalidPaste(e: ClipboardEvent) {
    const text = e.clipboardData?.getData('text') ?? '';
    if (/\D/.test(text)) {
      e.preventDefault(); // يمنع اللصق كله
    }
  }
  
  // onProfileChange(event:any) {
  //   this.uploded_img=[]
  //   if(event.target.files[0]?.size<=600000) {
  //     this.uploded_img.push(event.target.files[0])
  //     if (event.target.files && event.target.files[0]) {
  //       var filesAmount = event.target.files.length;
  //       for (let i = 0; i < filesAmount; i++) {
  //         var reader = new FileReader();
  //         // this.imagePath.push(...event.target.files)     imagePath :File[]= [];
  //         reader.onload = (event:any) => {
  //           this.images.push(event.target.result);
  //         }
  //         reader.readAsDataURL(event.target.files[i]);
  //       }
  //     }
      
  //   //  this.spinner.show();
  //     this.public_service.uploadFiles(this.uploded_img).subscribe((res:any)=>{
  //      this.image_exist =true ;
  //      this.images.push(this.environment+res['data'][0])
  //       //this.spinner.hide();
  //       if(res.status==true) {
  //         this.toastr.success(res.message ,'Success');
  //         this.form.patchValue({
  //           image:res['data'][0]
  //         })
  //       }
  //       else {
  //       //  this.spinner.hide();
  //         this.toastr.error(res?.errors[0],'Error');
  //       }
  //     },
  //     (err:any)=>{
  //     //  this.spinner.hide();
  //       this.toastr.error(err.error.errors[0],'Error')
  //     })
  //   } 
  //   else {
  //     this.toastr.error(this.translate.instant('VALIDATION.IMAGE_SIZE') ,'Error');
  //   }
  // }
 
  allCities() {
    this.public_service.allCities().subscribe((res:any)=>{
    this.cities=res['data']
   // console.log("cities",this.cities)
     if(this.cities.length!=0) {
      this.form.patchValue({
        city_id:this.cities[0]?.id
      })
     }
      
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

  goSignIn() {
    // if(this.phone) {
    //   this.router.navigate(['auth'], {queryParams: {phone:this.phone}});  
    // }
    // else {
    //   this.router.navigate(['auth'])
    // }

    if(this.phone!='' && this.path!='') {
      this.router.navigate(['auth'], {queryParams: {phone: this.itel_phone ,path:this.path}});  
    }
    else if (this.phone=='' && this.path!='') {
      this.router.navigate(['auth'], {queryParams: {path:this.path}}); 
    }
    else if (this.phone!='' && this.path=='') {
      this.router.navigate(['auth'], {queryParams: {phone:this.itel_phone}}); 
    }
    else {
      this.router.navigate(['auth'])
    }
  }
 
  get f():any {return this.form.controls}

  // submit(){
  //   this.submitted=true;

  //  // console.log("login",this.form.value , this.form.invalid)

  //   if(this.form.invalid){
  //     return ;
  //   }
     
  //   this.service.signup(this.form.value).subscribe((res:any)=>{
  //     if(res.status == true) {
  //       this.toastr.success(res.message ,'success');
  //       this.router.navigate(['/auth/verify',this.form.value.phone])
  //       this.SendOtp();
  //     }
  //     else {
  //       this.toastr.error(res?.errors[0],'error');
  //     }
  //   },
  //   (err:any)=>{
  //      this.toastr.error(err.error.errors[0],'error')
  //   })
 
  // }

  SendOtp() {
    this.submitted=true;
    let send_form:any ={
      country_code:this.form.value.country_code ,
      phone: this.form.value.phone,
      account_type:'client'
    }
    if(this.form.invalid) {
      return ;
    }
    this.service.sendOtp(send_form).subscribe((res:any)=>{
     // console.log("success" ,res)
      if(res?.status==true){
        this.toastr.success(res?.message ,'Success');
        // this.router.navigate(['/','signup',this.form.value.phone]) 
        sessionStorage.setItem('signup_form',JSON.stringify(this.form.value))
        if(res?.is_exist==true) {
          this.router.navigate(['/auth','login',this.form.value.intl_phone?.internationalNumber]) 
        }else {
          if (this.path=='') {
            this.router.navigate(['/auth','signup',this.form.value.intl_phone?.internationalNumber]) 
           }
           else {
            this.router.navigate(['/auth','signup',this.form.value.intl_phone?.internationalNumber], {queryParams: {path:this.path}}); 
           }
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

  getPhoneNumber() {
    const dialCode = this.form.value.intl_phone.dialCode.replace('+', '');
    const cleanedNumber = this.form.value.intl_phone.nationalNumber.replace(/\s+/g, '').replace(/^0/, '');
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


