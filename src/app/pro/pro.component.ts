import { Component, OnInit } from '@angular/core';
import { Ipro } from '../models/prod';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../products.service';
import { SnackbarService } from '../snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-pro',
  templateUrl: './pro.component.html',
  styleUrls: ['./pro.component.scss']
})
export class ProComponent implements OnInit {
prodObj!:Ipro

  productId!: string
products: any;
  constructor(
    private _routes : ActivatedRoute,
    private _productservice : ProductsService,
    private _snackbar : SnackbarService,
    private _router : Router,
    private _matdialog : MatDialog

  ) { }

  ngOnInit(): void {
    this.getproductDetails()

}

getproductDetails(){
  this._routes.paramMap.subscribe(params=>{
      this.productId = params['get']('id')!

      if(this.productId){
        this._productservice.fetchproduct(this.productId)
        .subscribe({
          next:data=>{
         
            this.prodObj = data
          },
          error:err=>{
            this._snackbar.OpensnackBar('failed')
          }
        })
      }
      
    })
  }

//   onEdit(id:string) {
//   this._router.navigate(['/edit', id]), {
//   relativeTo: this._routes.parent,
//      queryParamsHandling: 'preserve'
//     }
  
// }


onEdit(id: string) {
  this._router.navigate(
    ['edit', id],
    {
      relativeTo: this._routes.parent,
      queryParamsHandling: 'preserve'
    }
  );
}

onRemove(){
let matconfig = new MatDialogConfig()
matconfig.data = `Are you sure, you want to remove this product`,
matconfig.width = '450px'
this._matdialog.open(GetConfirmComponent, matconfig).afterClosed()
.subscribe(res =>{
  if(res){
    //API call
    this._productservice.removeproduct(this.productId)
    .subscribe({
      next:data=>{
        console.log(data);
        this._router.navigate(['/products'])
      },

      error:err=>{
        console.log(err);
        
      }
    })
  }
})



}
}

