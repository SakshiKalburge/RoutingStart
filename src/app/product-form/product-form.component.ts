import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipro } from '../models/prod';
import { UuidService } from '../uuid.service';
import { ProductsService } from '../products.service';
import { SnackbarService } from '../snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productForm') productForm !:NgForm
  isinEditMode : boolean = false
  productId!:string
  constructor(
    private _uuidsevice : UuidService,
    private _productservice : ProductsService,
    private _snackbarservice : SnackbarService,
    private _router : Router,
    private _routes :ActivatedRoute
  ) { }

  ngOnInit(): void {
   this.patchproductValue()
  }

  patchproductValue(){
    this.productId =  this._routes.snapshot.paramMap.get('id')!
   if(this.productId){
    //is in edit mode true kro
    this.isinEditMode = true
    //api call
    this._productservice.fetchproduct(this.productId)
    .subscribe({
      
      next:data=>{
        setTimeout(() => {
         this.productForm.form.patchValue(data)
      }, 0);
        
      },
      error:err=>{
        this._snackbarservice.OpensnackBar(err)
      }
    })
   }
   
   
   
  }

  onaddProduct(){
    if(this.productForm.valid){
      let proObj : Ipro = {...this.productForm.value, id:this._uuidsevice.uuid()}
      console.log(proObj);
      
      this._productservice.addproduct(proObj)
      .subscribe({
        next:data=>{
          this.productForm.reset()
          this._snackbarservice.OpensnackBar(`The product with ${data.id} is Created succesfully!!`)

          // this._router.navigate(['product'])
        },
        error:err=>{
          this._snackbarservice.OpensnackBar(`failed`)
        }
      })
    }
  
}

onupdateProduct(){
  if(this.productForm.valid){
    let uObj:Ipro = { ...this.productForm.value, id:this.productId}
    console.log(uObj);
    this._productservice.updateproduct(uObj)
    .subscribe({
      next:data=>{
        this._snackbarservice.OpensnackBar(`The product with id ${data.id} is Updated Succesfully!!`)
        this._router.navigate(['products'])
      },
      error:err=>{
        this._snackbarservice.OpensnackBar(err)
      }
    })
  }
}
}