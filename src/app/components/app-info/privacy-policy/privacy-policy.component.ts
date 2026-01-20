import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { PublicService } from '../../../services/public.service';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule ,TranslateModule], 
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.scss'
})
export class PrivacyPolicyComponent implements OnInit {
  privacy_policy:any;
  show_data:boolean=false
  constructor(private service:PublicService) {}

  ngOnInit(): void {
   this.privacyPolicyDetails();
  }

   privacyPolicyDetails() {
    this.show_data=false;
    this.service.appInfo().subscribe((res:any)=>{
       this.show_data=true;
       this.privacy_policy = res?.data?.client_app_info?.privacy_policy
       console.log("Details",res?.data?.client_app_info)
    },(err:any)=>{
       this.show_data=false;
    })
  }
}
