import { Component, OnInit } from '@angular/core';
import { PublicService } from '../../../services/public.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-terms-and-conditions',
  standalone: true,
  imports: [CommonModule ,TranslateModule], 
  templateUrl: './terms-and-conditions.component.html',
  styleUrl: './terms-and-conditions.component.scss'
})
export class TermsAndConditionsComponent implements OnInit {
  terms_conditions:any;
  show_data:boolean=false
  constructor(private service:PublicService) {}

  ngOnInit(): void {
   this.termsConditionsDetails();
  }

  termsConditionsDetails() {
    this.show_data=false;
    this.service.appInfo().subscribe((res:any)=>{
       this.show_data=true;
       this.terms_conditions = res?.data?.client_app_info?.terms_conditions
      //  console.log("Details",res?.data?.client_app_info)
    },(err:any)=>{
       this.show_data=false;
    })
  }
}