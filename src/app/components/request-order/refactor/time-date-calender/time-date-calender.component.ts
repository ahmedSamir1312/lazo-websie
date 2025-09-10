import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MAT_NATIVE_DATE_FORMATS, MatNativeDateModule, NativeDateAdapter } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { timer } from 'rxjs';
import { BsModalService } from 'ngx-bootstrap/modal';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(customParseFormat);
dayjs.extend(isBetween);
@Component({
  selector: 'app-time-date-calender',
  standalone: true,
   imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
   
  ],
  providers: [
    { provide: DateAdapter, useClass: NativeDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MAT_NATIVE_DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' } // يمكنك تغييره إلى 'ar-EG' لو كنت تستخدم اللغة العربية
  ],
  templateUrl: './time-date-calender.component.html',
  styleUrl: './time-date-calender.component.scss'
})
export class TimeDateCalenderComponent implements OnInit {
  
  @Output() dateEvent = new EventEmitter<any>();
  public pick_date:boolean =true;
  public available:boolean =false;

  public shift_one:boolean =true;
  public shift_two:boolean =false;

  public available_date:any;
  public minDate!: Date;
  public maxDate!: Date;
  public selectedDate: Date | null = null ; 
  data:any
  public currentTimePeriod: any = dayjs();
  public startTime = dayjs("09:00 AM", "hh:mm A");
  public endTime = dayjs("03:00 PM", "hh:mm A");
 
  am_time:boolean=false;
  pm_time:boolean=false;
  public today:any;
  constructor(public modalService:BsModalService) { }

  ngOnInit(): void {}

  ngAfterViewInit() {
   // console.log("TimeDateCalenderComponent",this.data)
    if(this.data=='hard') { 
   
    const hard=JSON.parse(localStorage.getItem('checkout_hard_form')||'{}')
    if(Object.keys(hard).length!=0) {
      if(this.shift_one) {
        this.dateEvent.emit({date:hard.delivery_date, time:hard.delivery_time})
      }
      else {
        this.dateEvent.emit({date: hard.delivery_date  , time:hard.delivery_time})
      }
    }
    const expected_processing_time = sessionStorage.getItem('expected_processing_time');
  
    this.minDate = dayjs().toDate();
    if (expected_processing_time) {
      this.maxDate = this.getDateAfterDays(expected_processing_time);
    } 
    else {
     this.maxDate = dayjs().add(2, 'day').toDate();
    }

    this.selectedDate = this.maxDate; 
    this.available_date = dayjs(this.maxDate).format('D MMM');
    this.am_time=false;
    this.pm_time=false;
   }
    else {
      this.today = dayjs().toDate(); 
     this.available_date = dayjs(this.today).format('D MMM');
      this.selectedDate =this.today;
      this.dateRangeFilter(this.today)
      this.changeDeliveryDate(this.today)
    }
  }
   
  dateRangeFilter = (d: Date | null): boolean => { //new
    const start = dayjs("03:00 PM", "hh:mm A");
    const end = dayjs("11:59 PM", "hh:mm A"); // بدل 24:00 AM الغير صحيحة
  
    if (this.currentTimePeriod.isBetween(start, end)) {
      if (!d) return false;
      this.am_time = true;
      this.pm_time = true;
      return dayjs(d).isAfter(dayjs(this.today), 'day'); // فقط التواريخ المستقبلية
    } else {
      if (!d) return false;
      const today = dayjs().startOf('day'); // 00:00 اليوم
      return dayjs(d).isSame(today, 'day') || dayjs(d).isAfter(today, 'day');
    }
  };
  

 //////////////////////////
  getDateAfterDays(daysString: string): Date {
    const days:any= daysString ;
    return dayjs().add(days, 'day').toDate();
  }
 
  changeDeliveryDate(date: Date) {
    this.selectedDate = date;
  
    if (this.data === 'soft') {
      const selectedDay = dayjs(date).format('YYYY-MM-DD');
      const today = dayjs(this.today).format('YYYY-MM-DD');
  
      if (selectedDay === today) {
        // افترض إن this.currentTimePeriod = dayjs() متعرفه قبل كده
        const current = this.currentTimePeriod; // ممكن تكون dayjs()
  
        const morningStart = dayjs('09:00 AM', 'hh:mm A');
        const morningEnd = dayjs('03:00 PM', 'hh:mm A');
  
        const eveningStart = dayjs('03:00 PM', 'hh:mm A');
        const eveningEnd = dayjs('11:59 PM', 'hh:mm A'); // بدل "24:00 AM"
  
        if (current.isBetween(morningStart, morningEnd)) {
          this.am_time = true;
          this.pm_time = false;
          this.shift_one = false;
          this.shift_two = true;
  
        } else if (current.isBetween(eveningStart, eveningEnd)) {
          this.pm_time = true;
          this.am_time = false;
          this.shift_one = true;
          this.shift_two = false;
  
        } else {
          this.am_time = false;
          this.pm_time = false;
          this.shift_one = false;
          this.shift_two = false;
        }
      } else {
        this.am_time = false;
        this.pm_time = false;
        this.shift_one = false;
        this.shift_two = false;
      }
    }
  }

  
  confirm() {
    if(this.shift_one) {
      this.dateEvent.emit({
        date: dayjs(this.selectedDate).format('DD MMM YYYY'),
        time: '9:00 AM to 3:00 PM'
      });
    }
    else {
      this.dateEvent.emit({
        date: dayjs(this.selectedDate).format('DD MMM YYYY'),
        time: '3:00 PM to 12:00 AM'
      });
    }
    timer(500).subscribe(()=>{
       this.modalService.hide()
    })
  }

  cancel() {
     this.dateEvent.emit({})
     timer(500).subscribe(()=>{
       this.modalService.hide()
    })
  }

}
