import { AfterViewChecked, Directive, OnInit } from '@angular/core';

@Directive({
  selector: '[megaMenu]',
  standalone: true
})
export class MegaMenuDirective implements OnInit , AfterViewChecked{
  menuLinks:any;
  mainMenu:any;
  subMenu:any;
  constructor() {
     

  
    
  }
  ngAfterViewChecked(): void {
    this.mainMenu = document.querySelector(".main_menu") as HTMLElement;
    this.subMenu= document.querySelector(".mega_menu.sub_menu") as HTMLElement;
    

  if (this.mainMenu){
    this.mainMenu.classList.toggle("active");
  }
    this.menuLinks = document.querySelectorAll(".main_menu ul li a");
    this.menuLinks.forEach((link:any) => {
      // console.log("SDASDSADSAD",link)
      link.addEventListener("click", (e:any) => {
        const parentLi = (link.parentElement as HTMLElement);
        const subMenu = parentLi.querySelector(".sub_menu") as HTMLElement;
        const angleIcon = link.querySelector(".fa-angle-right") as HTMLElement;
        // this.subMenu.classList.add('bg-dark');
        // console.log("SDASDSADSAD",link)
        if (parentLi.classList.contains("has_dropdown") && subMenu && angleIcon) {
          // Toggle sub-menu visibility
          subMenu.style.paddingLeft = "15px";
          subMenu.classList.toggle("active");

          // Toggle angle icon rotation
          angleIcon.classList.toggle("fa-rotate-90");
        }
      });
    });
  }
  ngOnInit(): void {
  
  }
 }
 

