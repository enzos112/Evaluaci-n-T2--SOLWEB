import { Category } from "./category";
import { Family } from "./family";
import { Laboratory } from "./laboratory";

export class Product {
  idProduct: number;
  name: string;
  presentation: string;
  description: string;
  unitPrice: number;
  stock: number;
  expired: string; // JSON envía las fechas como string
  category: Category;
  family: Family;
  laboratory: Laboratory;
}