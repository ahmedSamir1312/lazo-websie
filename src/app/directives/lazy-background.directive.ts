import { Directive, ElementRef, Input, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[lazyBackground]',
  standalone: true
})
export class LazyBackgroundDirective implements OnDestroy {
  @Input() lazyBackground: string | undefined;
  private observer!: IntersectionObserver;

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadBackground();
          observer.unobserve(this.el.nativeElement); // Stop observing once loaded
        }
      });
    });
  }

  ngOnInit() {
    if (this.lazyBackground) {
      this.observer.observe(this.el.nativeElement);
    }
  }

  private loadBackground() {
    if (this.lazyBackground) {
      this.renderer.setStyle(
        this.el.nativeElement,
        'background-image',
        `url(${this.lazyBackground})`
      );
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}