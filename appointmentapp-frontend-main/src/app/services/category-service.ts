import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Category } from '../model/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private url: string = `${environment.HOST}/category`;

  constructor(private http: HttpClient) { }

  findAll() {
    return this.http.get<Category[]>(this.url);
  }
}