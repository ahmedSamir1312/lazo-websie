 
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { Component, OnInit  ,  HostListener, ViewEncapsulation } from "@angular/core";
import { FormsModule } from "@angular/forms";
 
 
import { Router, RouterModule } from "@angular/router";
 
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [  FormsModule, HttpClientModule ,RouterModule ,CommonModule ], 
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class NavbarComponent implements OnInit {
 

  navbarOpen = false;
  public clicked = false;
  _el: any;
  user: any;
  toggleNavbar() {
  this.navbarOpen = !this.navbarOpen;
  }
  constructor(
  private router: Router,
  ) {}
 
  ngOnInit() {}
  onClick(event:any): void {
  event.preventDefault();
  event.stopPropagation();
  this.clicked = true;
  }
  @HostListener('document:click', ['event'])
  private clickedOutside(event:any): void {
  if (this.clicked) {
  this._el.nativeElement.querySelector('.dropdown-menu').classList.toggle('show');
  }
  }

 
}