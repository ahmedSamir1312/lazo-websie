import { Component, HostListener, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TopbarFilterComponent } from '../../components/filter/topbar-filter/topbar-filter.component';
import { filter } from 'rxjs';
import {  ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterModule,NavbarComponent ,TopbarFilterComponent],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss'
})
export class AppLayoutComponent implements OnInit{
  // @HostListener('window:popstate', ['$event'])
  //   onPopState(event:any) {
  //     window.scroll({ 
  //       top: 0, 
  //       left: 0, 
  //       behavior: 'smooth' 
  //     });
  //     console.log('Back button pressed' ,event);
  //     this.viewPortScroller.scrollToPosition([0, 0]);
  // }

  constructor(private router:Router ,  private viewPortScroller:ViewportScroller) {
   
    this.router.events.subscribe((e:any) => { //.pipe(filter((event:any) => event instanceof NavigationEnd)).subscribe((e) => {
      this.viewPortScroller.scrollToPosition([0, 0]);
      // if (e.navigationTrigger === 'popstate') { // browser back button
      // }
    }); 
 
  }

  ngOnInit(): void {
 
  }
 

}

