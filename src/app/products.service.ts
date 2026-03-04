import { Injectable } from '@angular/core';
import { Ipro } from './models/prod';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor() { }

  productArr : Array<Ipro>= [
    {
      pname:'Samsung M31',
      id:'101',
      pstatus:'In-progress',
      canReturn:'1',
      imgurl:'https://www.samsungmobilepress.com/media-assets/galaxy-a34-5g'
    },
     {
      pname:'Iphone ',
      id:'102',
      pstatus:'Dispatched',
      canReturn:'0',
      imgurl:'https://unsplash.com/s/photos/mobile-phone'
     
    },
     {
      pname:'Galaxy A32',
      id:'103',
      pstatus:'Delivered',
      canReturn:'1',
      imgurl:'https://news.samsung.com/in/samsung-launches-galaxy-a53-5g-with-64mp-ois-camera-and-5nm-processor-announces-exciting-pre-book-offers'
     },
     {
      pname:'Samsung TV',
      id:'104',
      pstatus:'In-progress',
      canReturn:'1',
      imgurl:'https://sevensense.in/smart-tvs/samsung-55-inch-crystal-4k-ultra-hd-smart-led-tv-review-unmatched-clarity-and-performance/?srsltid=AfmBOoqsi-jPUT4bRjGcDqNJoiLcX1U24Hlwo3IX_Dd0vPVE2aS8mFl_'
     },
     
  ]

  fetchproducts():Observable<Ipro[]>{
    return of(this.productArr)
  }

  fetchproduct(id:string):Observable<Ipro>{
    let pro =  this.productArr.find(p=>p.id === id)!
    return of(pro)
  }

  

  updateproduct(uObj:Ipro):Observable<Ipro>{
    let getindex = this.productArr.findIndex(p=>p.id === uObj.id)
    this.productArr[getindex] = uObj
    return of(uObj)
    
  }

  addproduct(prodObj:Ipro):Observable<Ipro>{
    this.productArr.push(prodObj)
    return of(prodObj)
  }

  removeproduct(id:string):Observable<Ipro>{
    let getIndex = this.productArr.findIndex(u=>u.id === id)
    let removepro = this.productArr.splice(getIndex,1)
    return of(removepro[0])
  }
}
