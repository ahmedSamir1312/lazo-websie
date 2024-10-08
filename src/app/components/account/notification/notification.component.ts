import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent  implements OnInit {
  hide:boolean=false ;
  @Output() notificationEvent = new EventEmitter<boolean>();

  constructor(){}

  ngOnInit(): void {
 
  }

  notificationMenuToggle(status:any) {
    this.notificationEvent.emit(status);
  }

}
