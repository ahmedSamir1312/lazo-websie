import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MAT_NATIVE_DATE_FORMATS, MatNativeDateModule, NativeDateAdapter } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import moment from 'moment';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { timer } from 'rxjs';
import { BsModalService } from 'ngx-bootstrap/modal';
// import { MomentPipe } from '../../../../pipes/moment.pipe';
 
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
  
  ////////////////////////////////////////////
  // public minDate :any ; 
  // public maxDate:any;
  // @ViewChild('picker') picker!: MatDatepicker<Date>;
  //constructor() {
  //   const expected_processing_time = sessionStorage.getItem('expected_processing_time');
  //   if (expected_processing_time) {
  //     this.minDate = moment().toDate();
  //     this.maxDate = this.getDateAfterDays(expected_processing_time);
  //   }
  // }

  // ngOnInit(): void {}

  //  ngAfterViewInit() {
  //   // فتح التقويم بعد عرض العنصر
  //   setTimeout(() => {
  //     this.picker.open();
  //   }, 1000);
  // }

  // getDateAfterDays(daysString: string): any {
  //   const days = parseInt(daysString.split(' ')[0], 10);
  //   const futureDate = moment().add(days, 'days');
  //   return futureDate.toDate();
  // }

  // dateRangeFilter = (date: Date | null): boolean => {
  //   if (!date) return false;
  //   const time = date.getTime();
  //   const disabledStartTime = new Date(this.minDate).setHours(0, 0, 0, 0);
  //   const disabledEndTime = new Date(this.maxDate).setHours(23, 59, 59, 999);
  //   return time >= this.minDate && !(time >= disabledStartTime && time <= disabledEndTime);
  // };

  // changeDeliveryDate(event: any) {}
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


  public currentTimePeriod:any=  moment();
  public startTime=moment("09:00 AM", "hh:mm A");
  public endTime=moment("03:00 PM", "hh:mm A");
  am_time:boolean=false;
  pm_time:boolean=false;
  public today:any;
  constructor(private modalService:BsModalService) {

    

    
  }

  ngOnInit(): void {}

  ngAfterViewInit() {
    console.log("TimeDateCalenderComponent",this.data)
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
 
    this.minDate = moment().toDate();
 
    if (expected_processing_time) {
      this.maxDate = this.getDateAfterDays(expected_processing_time);
    } 
    else {
      this.maxDate = moment().add(2, 'days').toDate();  
    }

    this.selectedDate = this.maxDate; 
    this.available_date=moment(this.maxDate).format('D MMM')
    this.am_time=false;
    this.pm_time=false;
   }
    else {
      this.today = moment().toDate();
      this.available_date=moment(this.today).format('D MMM');
      this.selectedDate =this.today;
      this.dateRangeFilter(this.today)
      this.changeDeliveryDate(this.today)
      // this.shift_one =false;
      // this.shift_two =false;
    }
  }
  ////////////soft////////// 
  dateRangeFilter = (d: Date | null): boolean => {
    // this.currentTimePeriod =  moment() 
    if(this.currentTimePeriod.isBetween(moment("15:00 PM", "hh:mm A"), moment("24:00 AM", "hh:mm A"))){
      if (!d) return false;
      this.am_time=true
      this.pm_time=true
      return d > this.today; // Only allow future dates
     
    }else {
      if (!d) return false; // If no date is selected, return false
      const today = new Date(); // Get today's date
      today.setHours(0, 0, 0, 0); // Normalize to 00:00:00 to ignore time comparison
      return d >= today; 
    }
  };

  // dateChange(event:any){
  //   // console.log("event",moment(event.value).format('YYYY-MM-DD') ,moment(this.today).format('YYYY-MM-DD'))
  //   if(moment(event.value).format('YYYY-MM-DD')==moment(this.today).format('YYYY-MM-DD')) {
  //     // this.currentTimePeriod =  moment() 
  //     // console.log("currentTimePeriod",this.currentTimePeriod)
  //     if (this.currentTimePeriod.isBetween(moment("09:00 AM", "hh:mm A"), moment("15:00 PM", "hh:mm A"))) {
  //       this.am_time=true;
  //       // console.log("first Current time is between start and end time.",this.am_time);
      
  //     } else if(this.currentTimePeriod.isBetween(moment("15:00 PM", "hh:mm A"), moment("24:00 AM", "hh:mm A"))){
  //       this.pm_time=true;
  //       // console.log("second Current time is between start and end time.",this.pm_time);
  //     } else {
  //       this.am_time=false;
  //       this.pm_time=false;
  //       // console.log("third Current time is between start and end time." );
  //     }
  //   } else {
  //     this.am_time=false;
  //     this.pm_time=false;
  //     // console.log("third Current time is between start and end time." );
  //   }
  // }

 //////////////////////////
  getDateAfterDays(daysString: string): Date {
    const days = daysString//parseInt(daysString.split(' ')[0], 10);
    return moment().add(days, 'days').toDate();
  }

  changeDeliveryDate(date: Date) {
    this.selectedDate = date;
    if(this.data=='soft'){
      if(moment(date).format('YYYY-MM-DD')==moment(this.today).format('YYYY-MM-DD')) {
        // this.currentTimePeriod =  moment() 
        // console.log("currentTimePeriod",this.currentTimePeriod)
        if (this.currentTimePeriod.isBetween(moment("09:00 AM", "hh:mm A"), moment("15:00 PM", "hh:mm A"))) {
          this.am_time=true;
          this.pm_time=false;
          this.shift_one =false;
          this.shift_two =true;
          // console.log("first Current time is between start and end time.",this.am_time);
         
        } else if(this.currentTimePeriod.isBetween(moment("15:00 PM", "hh:mm A"), moment("24:00 AM", "hh:mm A"))){
          this.pm_time=true;
          this.am_time=false;
          this.shift_one =true;
          this.shift_two =false;
        //  console.log("second Current time is between start and end time.",this.pm_time);
        } else {
          this.am_time=false;
          this.pm_time=false;
          this.shift_one =false;
          this.shift_two =false;
        //  console.log("third Current time is between start and end time." );
        }
      } else {
        this.am_time=false;
        this.pm_time=false;
        this.shift_one =false;
        this.shift_two =false;
        //console.log("fourth Current time is between start and end time." );
      }
    }
  }

  confirm() {
    if(this.shift_one) {
      this.dateEvent.emit({date:moment(this.selectedDate).format('DD MMM YYYY') , time:'9:00 AM to 3:00 PM'})
    }
    else {
      this.dateEvent.emit({date:moment(this.selectedDate).format('DD MMM YYYY') , time:'3:00 PM to 12:00 AM'})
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
