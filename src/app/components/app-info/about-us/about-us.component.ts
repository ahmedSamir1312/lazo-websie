import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PublicService } from '../../../services/public.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-about-us',
  standalone: true, 
  imports: [CommonModule ,TranslateModule], 
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent implements OnInit {
  about_data:any;
  show_data:boolean=false
  constructor(private service:PublicService) { 
  
  }

  ngOnInit(): void {
   this.aboutUsDetails();
  }

   aboutUsDetails() {
    this.show_data=false;
    this.service.appInfo().subscribe((res:any)=>{
       this.show_data=true;
       this.about_data = res?.data?.client_app_info?.about_app
       console.log("aboutUsDetails",res?.data?.client_app_info)
      //  console.log("faq", this.faqs)
    },(err:any)=>{
       this.show_data=false;
    })
  }
}
