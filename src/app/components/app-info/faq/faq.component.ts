import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PublicService } from '../../../services/public.service';
import { MatExpansionModule } from '@angular/material/expansion';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule ,TranslateModule , MatExpansionModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent implements OnInit {
  faqs:any=[];
  panelOpenState:boolean=false;
  constructor(private service:PublicService) { 

  }

  ngOnInit(): void {
   this.appFaqList();
  }
  
  appFaqList() {
    this.service.appInfo().subscribe((res:any)=>{
       this.faqs = res?.data?.faqs
      // console.log("faq",res?.data?.client_app_info)
       console.log("faq", this.faqs)
    })
  }
}
