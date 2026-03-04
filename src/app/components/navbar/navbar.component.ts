import { Component, OnInit } from '@angular/core';
import { RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  
})
export class NavbarComponent implements OnInit {

  istoggle : boolean = false
  constructor() { }

  ngOnInit(): void {
  }

}
