import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Ipro } from 'src/app/models/prod';
import { ProductFormComponent } from 'src/app/product-form/product-form.component';
import { ProductsService } from 'src/app/products.service';
import { SnackbarService } from 'src/app/snackbar.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  
productArr !:Array<Ipro>
  constructor(
    private _produservice : ProductsService,
    private _snackbar : SnackbarService,
    private __router : Router
  ) { }

  ngOnInit(): void {
    this.getProducte()
  }

  getProducte(){
    this._produservice.fetchproducts()
    .subscribe({
      next:data=>{
        this.productArr = data
        console.log(data);
      },
      error:err=>{
        console.log(err);
      }
    })
  }

  gotoproducts(product:Ipro){
    console.log(product);
    this.__router.navigate(['products', product.id],{
      queryParams:{
      canReturn :product.canReturn
      }
    })

  }

  // onopenadd(){
  //   let matRef  =  this._matdiaolg.open(ProductFormComponent,{
  //     width : '450px'
  //   })
  // }
}
