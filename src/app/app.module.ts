import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';
import { ProductsComponent } from './components/products/products.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { RouterLinkWithHref, RouterOutlet, RouterLinkActive } from "@angular/router";

import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { AuthComponent } from './auth/auth.component';
import { AppRoutingModule } from './app-routing.module';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material/material.module';
import { ProComponent } from './pro/pro.component';
import { SnackbarComponent } from './snackbar/snackbar.component';

import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    UsersComponent,
    ProductsComponent,
    FairsComponent,
    PageNotFoundComponent,
    AuthComponent,
    PagenotfoundComponent,
    ProductFormComponent,
    ProComponent,
    SnackbarComponent,
   
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    RouterLinkWithHref,
    BrowserModule,
    RouterOutlet,
    RouterLinkActive,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
