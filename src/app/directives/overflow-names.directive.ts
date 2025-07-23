import { Directive, ElementRef, Renderer2, AfterViewInit, HostListener } from '@angular/core';

@Directive({
  selector: '[overflowNames]',
  standalone: true
})
export class OverflowNamesDirective implements AfterViewInit  {
  constructor(private el: ElementRef, private renderer: Renderer2) {}
  ngAfterViewInit(): void {
 
  }
 
 myFunc() {
  const el = this.el.nativeElement;
  const wrapper = el.closest('.scroll-wrapper');
  
  if (!wrapper) return;
  
  const textWidth = el.scrollWidth;
  const visibleWidth = wrapper.clientWidth;
  
  const hasOverflow = textWidth > visibleWidth;
  
    if (hasOverflow) {
      const scrollAmount = textWidth - visibleWidth - 20; // تقدر تقلل 20 لو حابة
      const distance = Math.max(scrollAmount, 0);
    
      // خلي المتغير يمرر المسافة للحركة
      this.renderer.setStyle(el, '--scroll-distance', `-${distance}px`);
    
      // أضف كلاس الحركة
      this.renderer.addClass(el, 'scroll-shake-on-hover');
    }
 }
 @HostListener('mouseenter')
 onMouseEnter() {
   const el = this.el.nativeElement;
   this.renderer.removeClass(el, 'scroll-return'); // احتياطي
 
   void el.offsetWidth; // Force reflow
   this.myFunc(); // هيضيف scroll-shake-on-hover
 }
 
 @HostListener('mouseleave')
 onMouseLeave() {
   const el = this.el.nativeElement;
 
   this.renderer.removeClass(el, 'scroll-shake-on-hover');
   this.renderer.addClass(el, 'scroll-return');
 
   // امسح الكلاس بعد انتهاء الانيميشن (نفس مدة animation)
   setTimeout(() => {
     this.renderer.removeClass(el, 'scroll-return');
   }, 1000); // نفس مدة الانيميشن بالضبط
 }
 
}
 