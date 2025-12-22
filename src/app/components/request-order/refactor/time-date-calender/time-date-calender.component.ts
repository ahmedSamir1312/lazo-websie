// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, OnInit, Output } from '@angular/core';
// import { MatDatepickerModule } from '@angular/material/datepicker';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MAT_NATIVE_DATE_FORMATS, MatNativeDateModule, NativeDateAdapter } from '@angular/material/core';
// import { MatInputModule } from '@angular/material/input';
// import { TranslateModule } from '@ngx-translate/core';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { timer } from 'rxjs';
// import { BsModalService } from 'ngx-bootstrap/modal';
// import dayjs from 'dayjs';
// import customParseFormat from 'dayjs/plugin/customParseFormat';
// import isBetween from 'dayjs/plugin/isBetween';
// import utc from 'dayjs/plugin/utc';
// import timezone from 'dayjs/plugin/timezone';
// import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';

// dayjs.extend(customParseFormat);
// dayjs.extend(isBetween);
// dayjs.extend(utc);
// dayjs.extend(timezone);

// @Component({
//   selector: 'app-time-date-calender',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     ReactiveFormsModule,
//     TranslateModule,
//     MatDatepickerModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatNativeDateModule,
//   ],
//   providers: [
//     { provide: DateAdapter, useClass: NativeDateAdapter },
//     { provide: MAT_DATE_FORMATS, useValue: MAT_NATIVE_DATE_FORMATS },
//     { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
//   ],
//   templateUrl: './time-date-calender.component.html',
//   styleUrls: ['./time-date-calender.component.scss']
// })
// export class TimeDateCalenderComponent implements OnInit {

//   @Output() dateEvent = new EventEmitter<any>();

//   public pick_date: boolean = true;
//   public available: boolean = false;

//   public shift_one: boolean = true;
//   public shift_two: boolean = false;

//   public available_date: string = '';
//   public minDate!: Date;
//   public maxDate!: Date;
//   public selectedDate: Date | null = null;
//   public today!: Date;

//   am_time: boolean = false;
//   pm_time: boolean = false;

//   data: 'hard' | 'soft' | 'instant' = 'soft';
//   public currentTimePeriod: any = dayjs().local();
//   time_periods:any;
//   constructor(public modalService: BsModalService , private service:RefactorCheckoutService) { 
//     this.timePeriods();
//   }

//   ngOnInit(): void {}
  
//   timePeriods(){
//     this.service.timePeriodShifts().subscribe((res:any)=>{
//       this.time_periods=res?.data
//       console.log("time_periods",this.time_periods)
//     })
//   }

//   updateCalender(current_day_included:any){
//    console.log("current_day_included",current_day_included)
//   }
 
//   ngAfterViewInit() {
//     // 1) احسبي اليوم بدون timezone مشاكل
//     this.today = dayjs().startOf('day').toDate();
//     this.minDate = this.today;
  
//     if (this.data === 'hard') {
//       const expected_processing_time = sessionStorage.getItem('expected_processing_time');
//       const processingDays = expected_processing_time ? Number(expected_processing_time) : 3;
  
//       // أول يوم متاح للتوصيل
//       const firstAvailableDate = dayjs(this.today)
//         .add(processingDays + 1, 'day')
//         .startOf('day')
//         .toDate();
  
//       // 2) set the selected date properly
//       this.selectedDate = firstAvailableDate;
  
//       // 3) maxDate لسنة كاملة بدون لخبطة timezone
//       this.maxDate = dayjs(this.today).add(366, 'day').startOf('day').toDate();
//       // 4) ابعتي التاريخ للباك (لو موجود من قبل)
//       const hard = JSON.parse(localStorage.getItem('checkout_hard_form') || '{}');
//       if (Object.keys(hard).length !== 0) {
//         this.dateEvent.emit({
//           date: hard.delivery_date,
//           time: hard.delivery_time
//         });
//       }
  
//       // 5) فعّلي حساب الفترات
//       this.changeDeliveryDate(this.selectedDate);
  
//     } else {
//       // soft / instant
//       this.maxDate = dayjs(this.today).add(365, 'day').startOf('day').toDate();
//       this.selectedDate = this.today;
//       this.changeDeliveryDate(this.today);
//     }
  
//     this.available_date = dayjs(this.selectedDate).format('D MMM');
//   }
 
//   dateRangeFilter = (d: Date | null): boolean => {
//     if (!d) return false;
//     const date = dayjs(d).local().startOf('day');
//     const today = dayjs(this.today).local().startOf('day');

//     if (this.data === 'hard') {
//       const expected_processing_time = sessionStorage.getItem('expected_processing_time');
//       const processingDays = expected_processing_time ? Number(expected_processing_time) : 3;
//       const firstAvailableDate = dayjs(this.today).add(processingDays + 1, 'day').startOf('day');
//       return date.isAfter(firstAvailableDate, 'day') || date.isSame(firstAvailableDate, 'day')
//     }

//     // soft / instant → كل الأيام بعد اليوم مفتوحة
//     return date.isSame(today, 'day') || date.isAfter(today, 'day');
//   };

//   changeDeliveryDate(date: any) {
//     this.selectedDate = date;

//     const selectedDay = dayjs(date).format('YYYY-MM-DD');
//     const today = dayjs(this.today).format('YYYY-MM-DD');

//     if (selectedDay === today) {
//       const current = this.currentTimePeriod;

//       const morningStart = dayjs('09:00 AM', 'hh:mm A');
//       const morningEnd = dayjs('03:00 PM', 'hh:mm A');

//       const eveningStart = dayjs('03:00 PM', 'hh:mm A');
//       const eveningEnd = dayjs('11:59 PM', 'hh:mm A');

//       if (current.isBetween(morningStart, morningEnd)) {
//         this.am_time = true;
//         this.pm_time = false;
//         this.shift_one = false;
//         this.shift_two = true;
//       } else if (current.isBetween(eveningStart, eveningEnd)) {
//         this.pm_time = true;
//         this.am_time = false;
//         this.shift_one = true;
//         this.shift_two = false;
//       } else {
//         this.am_time = false;
//         this.pm_time = false;
//         this.shift_one = false;
//         this.shift_two = false;
//       }
//     } else {
//       this.am_time = false;
//       this.pm_time = false;
//       this.shift_one = false;
//       this.shift_two = false;
//     }
//   }

//   confirm() {
//     console.log("selectedDate",this.selectedDate == this.today)
//      if ( this.data=='hard' && this.selectedDate == this.today) {
//     // ممكن تظهر رسالة أو فقط ترجع بدون فعل شيء
//     return;
//   }
//     if (this.shift_one) {
//       this.dateEvent.emit({
//         date: dayjs(this.selectedDate).format('DD MMM YYYY'),
//         time: '9:00 AM to 3:00 PM'
//       });
//     } else {
//       this.dateEvent.emit({
//         date: dayjs(this.selectedDate).format('DD MMM YYYY'),
//         time: '3:00 PM to 12:00 AM'
//       });
//     }
//     timer(500).subscribe(() => this.modalService.hide());
//   }

//   cancel() {
//     this.dateEvent.emit({});
//     timer(500).subscribe(() => this.modalService.hide());
//   }
// }
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MAT_NATIVE_DATE_FORMATS,
  MatNativeDateModule,
  NativeDateAdapter
} from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { timer } from 'rxjs';
import { BsModalService } from 'ngx-bootstrap/modal';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { RefactorCheckoutService } from '../../../../services/refactor-checkout.service';

dayjs.extend(customParseFormat);
dayjs.extend(isBetween);
dayjs.extend(utc);
dayjs.extend(timezone);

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
    MatNativeDateModule
  ],
  providers: [
    { provide: DateAdapter, useClass: NativeDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MAT_NATIVE_DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
  ],
  templateUrl: './time-date-calender.component.html',
  styleUrls: ['./time-date-calender.component.scss']
})
export class TimeDateCalenderComponent implements OnInit {

  @Output() dateEvent = new EventEmitter<any>();

  public pick_date: boolean = true;
  public available: boolean = false;

  public available_date: string = '';
  public minDate!: Date;
  public maxDate!: Date;
  public selectedDate: Date | null = null;
  public today!: Date;

  am_time: boolean = false;
  pm_time: boolean = false;

  data: 'hard' | 'soft' | 'instant' = 'soft';

  public currentTimePeriod = dayjs().local();
  public time_periods: any;

  // 🔹 المهم هنا
  public currentDayIncluded: boolean = false;

  constructor(
    public modalService: BsModalService,
    private service: RefactorCheckoutService
  ) {
    this.timePeriods();
  }

  ngOnInit(): void {}

  timePeriods() {
    this.service.timePeriodShifts().subscribe((res: any) => {
      this.time_periods = res?.data;
    });
  }

  ngAfterViewInit() {
    this.today = dayjs().startOf('day').toDate();
    this.maxDate = dayjs(this.today).add(366, 'day').startOf('day').toDate();

    if (this.data === 'hard') {
      // الافتراضي: لا تحسب النهارده
      this.updateCalender(false);
    } else {
      // soft / instant
      this.minDate = this.today;
      this.selectedDate = this.today;
      this.available_date = dayjs(this.today).format('D MMM');
      this.changeDeliveryDate(this.today);
    }
  }

  // 🔹 الدالة الأساسية المطلوبة
  updateCalender(current_day_included: boolean) {
    this.currentDayIncluded = current_day_included;
  
    const expected_processing_time =
      Number(sessionStorage.getItem('expected_processing_time')) ;
  
    const daysToAdd = current_day_included
      ? expected_processing_time
      : expected_processing_time + 1;
  
    const firstAvailableDate = dayjs(this.today)
      .add(daysToAdd, 'day')
      .startOf('day')
      .toDate();
  
    this.minDate = firstAvailableDate;
    this.selectedDate = firstAvailableDate;
    this.available_date = dayjs(firstAvailableDate).format('D MMM');
  
    console.log(
      'FINAL:',
      this.minDate,
      this.selectedDate,
      this.available_date
    );
  
    this.changeDeliveryDate(this.selectedDate);
  }
  
  

  dateRangeFilter = (d: Date | null): boolean => {
    if (!d) return false;

    const date = dayjs(d).startOf('day');

    const expected_processing_time =
      Number(sessionStorage.getItem('expected_processing_time')) || 3;

    const startDate = this.currentDayIncluded
      ? dayjs(this.today)
      : dayjs(this.today).add(1, 'day');

    const firstAvailableDate = startDate
      .add(expected_processing_time, 'day')
      .startOf('day');

    return (
      date.isSame(firstAvailableDate, 'day') ||
      date.isAfter(firstAvailableDate, 'day')
    );
  };

  changeDeliveryDate(date: any) {
    this.selectedDate = date;

    const selectedDay = dayjs(date).format('YYYY-MM-DD');
    const today = dayjs(this.today).format('YYYY-MM-DD');

    if (selectedDay === today) {
      const current = this.currentTimePeriod;

      const morningStart = dayjs('09:00 AM', 'hh:mm A');
      const morningEnd = dayjs('03:00 PM', 'hh:mm A');

      const eveningStart = dayjs('03:00 PM', 'hh:mm A');
      const eveningEnd = dayjs('11:59 PM', 'hh:mm A');

      this.am_time = current.isBetween(morningStart, morningEnd);
      this.pm_time = current.isBetween(eveningStart, eveningEnd);
    } else {
      this.am_time = false;
      this.pm_time = false;
    }
  }

  confirm() {
    if (!this.selectedDate) return;

    this.dateEvent.emit({
      date: dayjs(this.selectedDate).format('DD MMM YYYY'),
      time: this.am_time
        ? '9:00 AM to 3:00 PM'
        : '3:00 PM to 12:00 AM'
    });

    timer(500).subscribe(() => this.modalService.hide());
  }

  cancel() {
    this.dateEvent.emit({});
    timer(500).subscribe(() => this.modalService.hide());
  }
}
