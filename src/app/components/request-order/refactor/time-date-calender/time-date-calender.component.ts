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
  public selectedPeriod: any = null;
  public available_date!: any  ;
  public minDate!: Date;
  public maxDate!: Date;
  public selectedDate: Date | null = null;
  public today!: Date;
  availableDateText:string='';
  data:any;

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
  defaultPeriod:any;
  timePeriods() {
    this.service.timePeriodShifts().subscribe((res: any) => {
      this.time_periods = res?.data || [];
  
      // اختر أول فترة فيها is_current_day_included = true ك default
     this.defaultPeriod = this.time_periods.find((p:any) => p.is_current_day_included);
      if (this.defaultPeriod) {
        this.selectedPeriod = this.defaultPeriod;
        this.updateCalender(this.defaultPeriod.is_current_day_included);
      }
    });
  }
 
  // selectPeriod(period: any) {
  //   this.selectedPeriod = period; // خلي هذه هي المختارة
  //   this.updateCalender(period.is_current_day_included);
  // }

  selectPeriod(period: any) {
  this.selectedPeriod = period;

  if (!this.selectedDate || !this.available_date) {
    // fallback آمن
    this.updateCalender(period.is_current_day_included);
    return;
  }

  const selectedDay = dayjs(this.selectedDate).startOf('day');
  const availableDay = dayjs(this.available_date).startOf('day');

  // ✅ لو التاريخ المختار هو نفس available_date
  if (selectedDay.isSame(availableDay, 'day')) {
    // كمّلي نفس اللوجيك القديم (expected_processing_time + current_day_included)
    this.updateCalender(period.is_current_day_included);
  } 
  // ✅ لو التاريخ المختار بعد available_date
  else if (selectedDay.isAfter(availableDay, 'day')) {
    // سيبي التاريخ المختار زي ما هو
    this.available = true;
    this.pick_date = false;

    // تحديث العرض فقط
    this.availableDateText = dayjs(this.available_date).format('D MMM');
  } 
  // 🔁 أي حالة تانية (احتياطي)
  else {
    this.updateCalender(period.is_current_day_included);
  }
}


  selectPickDate() {
    this.pick_date = false;
    this.available = true;
  
    // // خلي الـ selectedDate = minDate (أول تاريخ متاح)
    // this.selectedDate = this.minDate;
    // this.available_date = this.minDate;
    // this.availableDateText = dayjs(this.minDate).format('D MMM');
  
    // // عشان تتأكد update logic
    // this.changeDeliveryDate(this.selectedDate);
  }

  
  selectToday() {
    // لو فيه فترة مختارة مسبقًا، خليه هو المحدد
    if (this.selectedPeriod) {
      this.updateCalender(this.selectedPeriod.is_current_day_included);
      this.available = false;
      this.pick_date = true;
    } else {
      // لو مفيش selectedPeriod بعد، اختار أول فترة فيها is_current_day_included = true
      const defaultPeriod = this.time_periods?.find((p: any) => p.is_current_day_included) 
                            || this.time_periods?.[0]; // fallback لأول فترة
      if (defaultPeriod) {
        this.selectedPeriod = defaultPeriod;
        this.updateCalender(defaultPeriod.is_current_day_included);
        this.available = false;
        this.pick_date = true;
      } else {
        // fallback لو مفيش أي فترة
        this.pick_date = true;
        this.available = false;
        this.selectedDate = this.today;
        this.available_date = this.today;
        this.availableDateText = dayjs(this.today).format('D MMM');
      }
    }
  }
  
  ngAfterViewInit() {
  this.today = dayjs().startOf('day').toDate();
  this.maxDate = dayjs(this.today).add(366, 'day').startOf('day').toDate();

  if (this.data == 'hard') {
    // الحساب الحقيقي يتم من updateCalender حسب الفترة
    this.updateCalender(this.selectedPeriod?.is_current_day_included ?? false);
  } else {
    // soft / instant
    const isTodayIncluded = this.selectedPeriod?.is_current_day_included ?? true;

    const baseDate = isTodayIncluded
      ? this.today
      : dayjs(this.today).add(1, 'day').toDate();

    this.minDate = baseDate;
    this.selectedDate = baseDate;
    this.available_date = baseDate;
    this.availableDateText = dayjs(baseDate).format('D MMM');

    this.changeDeliveryDate(baseDate);
  }
}

updateCalender(current_day_included: boolean) {
  this.currentDayIncluded = current_day_included;

  let firstAvailableDate: Date;

  // ✅ HARD → فيه processing time
  if (this.data == 'hard') {
    const expected_processing_time =
      Number(sessionStorage.getItem('expected_processing_time')) || 0;

    const daysToAdd = current_day_included
      ? expected_processing_time
      : expected_processing_time + 1;

    firstAvailableDate = dayjs(this.today)
      .add(daysToAdd, 'day')
      .startOf('day')
      .toDate();
  } 
  // ✅ SOFT / INSTANT → مفيش processing time
  else {
    firstAvailableDate = current_day_included
      ? this.today
      : dayjs(this.today).add(1, 'day').startOf('day').toDate();
  }

  this.minDate = firstAvailableDate;
  this.selectedDate = firstAvailableDate;
  this.available_date = firstAvailableDate;
  this.availableDateText = dayjs(firstAvailableDate).format('D MMM');

  this.changeDeliveryDate(firstAvailableDate);
}

dateRangeFilter = (d: Date | null): boolean => {
  if (!d) return false;

  const date = dayjs(d).startOf('day');
  let firstAvailableDate: dayjs.Dayjs;

  // ✅ HARD
  if (this.data == 'hard') {
    const expected_processing_time =
      Number(sessionStorage.getItem('expected_processing_time')) || 0;

    const startDate = this.currentDayIncluded
      ? dayjs(this.today)
      : dayjs(this.today).add(1, 'day');

    firstAvailableDate = startDate
      .add(expected_processing_time, 'day')
      .startOf('day');
  } 
  // ✅ SOFT / INSTANT
  else {
    firstAvailableDate = this.currentDayIncluded
      ? dayjs(this.today)
      : dayjs(this.today).add(1, 'day');
  }

  return (
    date.isSame(firstAvailableDate, 'day') ||
    date.isAfter(firstAvailableDate, 'day')
  );
};

  // ngAfterViewInit() {
  //   this.today = dayjs().startOf('day').toDate();
  //   this.maxDate = dayjs(this.today).add(366, 'day').startOf('day').toDate();

  //   if (this.data == 'hard') {
  //     // الافتراضي: لا تحسب النهارده
  //     this.updateCalender(false);
  //   } else {
  //     // soft / instant
  //     this.minDate = this.today;
  //     this.selectedDate = this.today;
  //     this.available_date = dayjs(this.today).format('D MMM');
  //     this.availableDateText =(dayjs(this.today).format('D MMM')).toString();
  //     this.changeDeliveryDate(this.today);
  //   }
  // }

  // 🔹 الدالة الأساسية المطلوبة
  // updateCalender(current_day_included: boolean) {
  //   this.currentDayIncluded = current_day_included;
  
  //   const expected_processing_time =
  //     Number(sessionStorage.getItem('expected_processing_time')) || 0;
  
  //   const daysToAdd = this.currentDayIncluded
  //     ? expected_processing_time
  //     : expected_processing_time + 1;
  
  //   const firstAvailableDate = dayjs(this.today)
  //     .add(daysToAdd, 'day')
  //     .startOf('day')
  //     .toDate();
  
  //   this.minDate = firstAvailableDate;
  //   this.selectedDate = firstAvailableDate;
  
  //   // ✅ خزني Date حقيقي
  //   this.available_date = firstAvailableDate;
  //   this.availableDateText =(dayjs(this.available_date).format('D MMM')).toString();
  //   // ✅ string للعرض فقط
  //   // this.available_date = dayjs(firstAvailableDate).format('D MMM');
  
  //   this.changeDeliveryDate(this.selectedDate);
  // }
  
  // dateRangeFilter = (d: Date | null): boolean => {
  //   if (!d) return false;

  //   const date = dayjs(d).startOf('day');

  //   const expected_processing_time =
  //     Number(sessionStorage.getItem('expected_processing_time')) || 3;

  //   const startDate = this.currentDayIncluded
  //     ? dayjs(this.today)
  //     : dayjs(this.today).add(1, 'day');

  //   const firstAvailableDate = startDate
  //     .add(expected_processing_time, 'day')
  //     .startOf('day');

  //   return (
  //     date.isSame(firstAvailableDate, 'day') ||
  //     date.isAfter(firstAvailableDate, 'day')
  //   );
  // };

  changeDeliveryDate(date: any) {
    this.selectedDate = date;
  
    const selectedDay = dayjs(date).startOf('day');
    const availableDay = dayjs(this.available_date).startOf('day');
    this.availableDateText =(dayjs(this.available_date).format('D MMM')).toString();
    console.log(
      'COMPARE:',
      selectedDay.format('YYYY-MM-DD'),
      availableDay.format('YYYY-MM-DD')
    );
  
    if (selectedDay.isSame(availableDay, 'day')) {
      this.available = false;
      this.pick_date = true;
    } else {
      this.available = true;
      this.pick_date = false;
    }
  }
   
  confirm() {
    if (!this.selectedDate) return;
    console.log(this.selectedPeriod , this.selectedDate)
      this.dateEvent.emit({
      date: dayjs(this.selectedDate).format('DD MMM YYYY'),
      time: this.selectedPeriod
    });
   
    timer(500).subscribe(() => this.modalService.hide());
  }

  cancel() {
    this.dateEvent.emit({});
    timer(500).subscribe(() => this.modalService.hide());
  }
}
