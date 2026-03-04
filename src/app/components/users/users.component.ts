import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
  encapsulation:ViewEncapsulation.Emulated
})
export class UsersComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
