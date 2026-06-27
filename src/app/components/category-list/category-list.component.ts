import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit{
  categories: string[] = [];


  catImages: Record<string, string> = {
    Electronics: 'https://i.pinimg.com/736x/cf/02/ff/cf02ffc83ffdfe48e347b5d9e368e12d.jpg',
    Books: 'https://i.pinimg.com/1200x/ba/5e/b2/ba5eb2e7915eb2c915f10f5a2a05a685.jpg',
    Clothing: 'https://i.pinimg.com/736x/55/13/15/5513152595d0e36c5b26d4adf676ebe1.jpg'
  };

  constructor(private productSvc: ProductService) {}

  ngOnInit(): void {
    this.categories = this.productSvc.getCategories();
  }

  srcFor(cat: string): string {
    return this.catImages[cat] || `https://picsum.photos/seed/${cat}/800/600`;
  }
}



