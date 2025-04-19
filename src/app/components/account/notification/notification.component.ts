import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../../services/public.service';
import { MomentPipe } from '../../../pipes/moment.pipe';
import { environment } from '../../../../environments/environment';
 
@Component({
  selector: 'notification',
  standalone: true,
  imports: [CommonModule ,MomentPipe],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent  implements OnInit {
  hide:boolean=false ;
  @Output() notificationEvent = new EventEmitter<boolean>();
  notifications:any=[];
  toggle:boolean=false;
  constructor(private public_service:PublicService){}

  ngOnInit(): void {
    this.notificationList()
  }
  
  notificationList(){
    this.toggle=true;
    this.public_service.allNotification().subscribe((res:any)=>{
      this.toggle=false;
      this.notifications= res?.data?.data;
      //console.log("res",this.notifications)
    },(err:any)=>{
      this.toggle=false;
    })
  }
  
  notificationMenuToggle(status:any) {
    this.notificationEvent.emit(status);
    //console.log("notification",status)
  }

  changeNotificationStatus(notification_id:number) {
    this.notificationMenuToggle(true)
    this.public_service.readNotification(notification_id).subscribe((res:any)=>{
      this.notifications.filter((note:any ,index:any)=> {
        if(note?.id == res?.data?.id) {
          this.notifications[index].is_read=1 ;
        }   
        return this.notifications ;
       })
    })
  }

}
