import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';


const matArray = [MatButtonModule,MatSnackBarModule,MatCardModule,MatDialogModule]

@NgModule({
  
  imports: [
   ...matArray
  ],
  exports:[...matArray]
})
export class MaterialModule { }
