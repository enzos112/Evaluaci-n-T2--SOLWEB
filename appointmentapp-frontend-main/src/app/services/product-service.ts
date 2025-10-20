import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Product } from '../model/product';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url: string = `${environment.HOST}/product`;
  private productChange = new Subject<Product[]>();

  constructor(private http: HttpClient) { }

  findAll() {
    return this.http.get<Product[]>(this.url);
  }

  findById(id: number) {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  save(product: Product) {
    return this.http.post(this.url, product);
  }

  update(id: number, product: Product) {
    return this.http.put(`${this.url}/${id}`, product);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  // --- Getters y Setters para la variable reactiva ---
  getProductChange(){
    return this.productChange.asObservable();
  }

  setProductChange(products: Product[]){
    this.productChange.next(products);
  }
}