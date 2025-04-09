import { Directive, ElementRef, EventEmitter, HostListener, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[preventClickDrag]',
  standalone: true
})
export class PreventClickDragDirective {
 
  // private isDragging = false;  // حالة السحب
  // private startX = 0;          // لتخزين مكان البداية لعملية السحب
  // private startY = 0;          // لتخزين مكان البداية لعملية السحب
  // private threshold = 10;      // المسافة التي تحدد السحب

    @Output() isDragChanged = new EventEmitter<boolean>();  // إبلاغ المكون إذا كان هناك سحب

  // constructor() {
    
  // }

  // // عند الضغط على العنصر (mousedown)
  // @HostListener('mousedown', ['$event'])
  // onMouseDown(event: MouseEvent) {
  //   this.startX = event.clientX;
  //   this.startY = event.clientY;
  //   this.isDragging = false; // بداية السحب
  //   this.isDragChanged.emit(this.isDragging); // إرسال حالة السحب للمكون
   
  // }

  // // عند تحرك الفأرة (mousemove)
  // @HostListener('mousemove', ['$event'])
  // onMouseMove(event: MouseEvent) {
  //   // إذا تحرك المؤشر مسافة أكبر من العتبة المحددة، اعتبره سحبًا
  //   const diffX = Math.abs(event.clientX - this.startX);
  //   const diffY = Math.abs(event.clientY - this.startY);

  //   if (diffX > this.threshold || diffY > this.threshold) {
  //     this.isDragging = true;  // السحب بدأ
  //     this.isDragChanged.emit(this.isDragging); // إرسال حالة السحب للمكون
  //   }
  // }

  // // عند رفع الفأرة (mouseup)
  // @HostListener('mouseup', ['$event'])
  // onMouseUp(event: MouseEvent) {
  //   this.isDragging = false; // إعادة تعيين حالة السحب
  //   this.isDragChanged.emit(this.isDragging); // إرسال حالة السحب للمكون
  // }

  // // منع تنفيذ الـ click إذا كان هناك سحب
  // @HostListener('click', ['$event'])
  // onClick(event: MouseEvent) {
  //   if (this.isDragging) {
  //     event.preventDefault();  // منع تنفيذ الـ click
  //     event.stopPropagation(); // منع انتشار الـ click
  //   }
  // }
}