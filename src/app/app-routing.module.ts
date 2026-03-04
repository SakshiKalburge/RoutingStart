import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Route, RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';
import { ProductsComponent } from './components/products/products.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProComponent } from './pro/pro.component';



const appRoutes : Routes = [
  
{
  path:'home',
  component:HomeComponent
},
{
  path:'',
  component:HomeComponent
},

{

  path:'users',
  component:UsersComponent
},
{
  path:'products',
  component:ProductsComponent,
  children:[
    {
      path:'addproduct',
      component:ProductFormComponent
    },
    {
      path:':id',
      component:ProComponent
    },
      {
      path:':id/edit',
      component:ProductFormComponent
    },
  
   
  ]
},
{
  path:'fairs',
  component:FairsComponent

},
// {
//   path:'**',
//   component:PageNotFoundComponent
// }
]

@NgModule({
  imports:[RouterModule.forRoot(appRoutes)],
  exports:[RouterModule]
})
export class AppRoutingModule { }