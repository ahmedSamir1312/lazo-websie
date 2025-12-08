import { AfterViewInit, Directive, ElementRef, HostListener, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[owlButtons]',
  standalone: true
})
export class OwlButtonsDirective  implements OnInit, OnDestroy {
  @Input() owlCarousel: any; // Reference to the owl-carousel instance
  private nextButton!: HTMLElement;
  private prevButton!: HTMLElement;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    // Ensure owl-carousel buttons are accessible
    const owlCarouselElement = this.el.nativeElement.closest('.owl-carousel-o');
    if (owlCarouselElement) {
      this.nextButton = owlCarouselElement.querySelector('.owl-next');
      this.prevButton = owlCarouselElement.querySelector('.owl-prev');
      this.updateButtonStates();
    }

    // Listen for changes in the carousel's position
    if (this.owlCarousel) {
      this.owlCarousel.on('changed.owl.carousel', () => {
        this.updateButtonStates();
      });
    }
  }

  ngOnDestroy(): void {
    // Clean up event listeners when the directive is destroyed
    if (this.owlCarousel) {
      this.owlCarousel.off('changed.owl.carousel');
    }
  }

  // Disable or enable the navigation buttons based on the carousel's position
  private updateButtonStates(): void {
    if (this.owlCarousel) {
      const currentIndex = this.owlCarousel.relative(this.owlCarousel.current());
      const totalItems = this.owlCarousel.items().length;

      // Disable the "Previous" button if we are at the first item
      if (this.prevButton) {
        if (currentIndex === 0) {
          this.renderer.setAttribute(this.prevButton, 'aria-disabled', 'true');
          this.renderer.addClass(this.prevButton, 'disabled');
        } else {
          this.renderer.removeAttribute(this.prevButton, 'aria-disabled');
          this.renderer.removeClass(this.prevButton, 'disabled');
        }
      }

      // Disable the "Next" button if we are at the last item
      if (this.nextButton) {
        if (currentIndex === totalItems - 1) {
          this.renderer.setAttribute(this.nextButton, 'aria-disabled', 'true');
          this.renderer.addClass(this.nextButton, 'disabled');
        } else {
          this.renderer.removeAttribute(this.nextButton, 'aria-disabled');
          this.renderer.removeClass(this.nextButton, 'disabled');
        }
      }
    }
  }
}