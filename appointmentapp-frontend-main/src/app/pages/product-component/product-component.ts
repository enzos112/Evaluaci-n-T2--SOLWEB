import { Component, OnInit } from '@angular/core';
import { Product } from '../../model/product';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog'; // <-- Importante
import { ProductModalComponent } from './product-modal/product-modal';

@Component({
  selector: 'app-product-component',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-component.html',
  styleUrls: ['./product-component.css']
})
export class ProductComponent implements OnInit {

  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private dialog: MatDialog // <-- Inyectamos MatDialog
  ) {}

  ngOnInit(): void {
    this.productService.findAll().subscribe(data => {
      this.products = data;
    });

    this.productService.getProductChange().subscribe(data => {
      this.products = data;
    });
  }

  // Función para abrir el diálogo de Material
  openDialog(product?: Product) {
    this.dialog.open(ProductModalComponent, {
      width: '800px', // Ancho del modal
      data: product // Enviamos el producto al modal
    });
  }

  delete(id: number) {
    if (confirm('¿Está seguro de que desea eliminar este producto?')) {
      this.productService.delete(id).subscribe(() => {
        this.productService.findAll().subscribe(data => {
          this.productService.setProductChange(data);
        });
      });
    }
  }
}