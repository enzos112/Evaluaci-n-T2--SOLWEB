import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog'; // <-- Importante
import { Product } from '../../../model/product';
import { ProductService } from '../../../services/product-service';
import { Category } from '../../../model/category';
import { Family } from '../../../model/family';
import { Laboratory } from '../../../model/laboratory';
import { CategoryService } from '../../../services/category-service';
import { FamilyService } from '../../../services/family-service';
import { LaboratoryService } from '../../../services/laboratory-service';

// Módulos de Material para el formulario
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule
  ],
  templateUrl: './product-modal.html',
  styleUrls: ['./product-modal.css']
})
export class ProductModalComponent implements OnInit {

  form: FormGroup;
  isEditMode: boolean = false;
  product: Product;
  minDate: Date;
  categories: Category[] = [];
  families: Family[] = [];
  laboratories: Laboratory[] = [];

  constructor(
    private dialogRef: MatDialogRef<ProductModalComponent>, // Correcta inyección
    @Inject(MAT_DIALOG_DATA) private data: Product, // Recibimos datos
    private productService: ProductService,
    private categoryService: CategoryService,
    private familyService: FamilyService,
    private laboratoryService: LaboratoryService
  ) {
    this.minDate = new Date();
  }

  ngOnInit(): void {
    this.product = this.data ? { ...this.data } : null;
    this.isEditMode = this.product != null && this.product.idProduct > 0;
    this.loadDropdowns();

    this.form = new FormGroup({
        idProduct: new FormControl(this.isEditMode ? this.product.idProduct : null),
        name: new FormControl(this.isEditMode ? this.product.name : '', [Validators.required, Validators.minLength(5)]),
        presentation: new FormControl(this.isEditMode ? this.product.presentation : '', Validators.required),
        description: new FormControl(this.isEditMode ? this.product.description : '', Validators.required),
        unitPrice: new FormControl(this.isEditMode ? this.product.unitPrice : 0, [Validators.required, Validators.min(0)]),
        stock: new FormControl(this.isEditMode ? this.product.stock : 0, [Validators.required, Validators.min(0)]),
        expired: new FormControl(this.isEditMode ? new Date(this.product.expired) : new Date(), Validators.required),
        category: new FormControl(this.isEditMode ? this.product.category : null, Validators.required),
        family: new FormControl(this.isEditMode ? this.product.family : null, Validators.required),
        laboratory: new FormControl(this.isEditMode ? this.product.laboratory : null, Validators.required),
    });
  }

  loadDropdowns() {
    this.categoryService.findAll().subscribe(data => this.categories = data);
    this.familyService.findAll().subscribe(data => this.families = data);
    this.laboratoryService.findAll().subscribe(data => this.laboratories = data);
  }

  save() {

  console.log('Botón Guardar presionado');
  console.log('¿El formulario es válido?', this.form.valid);
  console.log('Valor actual del formulario:', this.form.value);


  if (this.form.invalid) {
    this.form.markAllAsTouched();  
    return;
  }

    const productData: Product = this.form.value;

    const operation = this.isEditMode 
      ? this.productService.update(productData.idProduct, productData)
      : this.productService.save(productData);

    operation.subscribe(() => {
      this.productService.findAll().subscribe(data => {
        this.productService.setProductChange(data);
        this.close('saved');
      });
    });
  }

  close(status?: string){
    this.dialogRef.close(status);
  }

  compareObjects(o1: any, o2: any): boolean {
    if (o1 && o2) {
      return o1.idCategory === o2.idCategory || o1.idFamily === o2.idFamily || o1.idLaboratory === o2.idLaboratory;
    }
    return o1 === o2;
  }
}