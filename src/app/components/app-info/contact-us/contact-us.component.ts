import { Component, OnInit } from '@angular/core';
import { PublicService } from '../../../services/public.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface ContactInfo {
  contact_email?: string;
  contact_phone?: string;
  contact_whatsapp?: string;
}
 

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule ,TranslateModule], 
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
 
export class ContactUsComponent implements OnInit {
 
  contact_data!:ContactInfo;
 // show_data:boolean=false
  constructor(private service:PublicService) {}

  ngOnInit(): void {
   this.contactUsDetails();
  }

  contactUsDetails(): void {
   // this.show_data = false;
    
    this.service.appInfo().subscribe((res: any) => {
        const info = res?.data?.client_app_info;

        this.contact_data = {
          contact_email: info?.contact_email,
          contact_phone: info?.contact_phone,
          contact_whatsapp: info?.contact_whatsapp
        };

       // this.show_data = true;
      },
      (err:any)=>{
      //  this.show_data = false;
      })
     
  }
}

