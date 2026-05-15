import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  title: string;
  image: string;
  summary: string;
  details: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly title = 'Pandan Industry';
  readonly motto = 'Preserving heritage, creating futures';

  readonly products: Product[] = [
    {
      title: 'Sambalilo',
      image:
        'sambalilo-img.jpg',
      summary: 'Traditional Filipino hand-woven, broad-brimmed hat for sun protection.',
      details:
        'The sambalilo is a traditional Filipino handwoven hat with a broad brim, crafted for sun protection. Available in varieties including Tinik, Pamboy, Bicol, and Pinagampang—each with unique weaving patterns and regional characteristics.',
    },
    {
      title: 'Tampipi',
      image:
        'tampipi-img.jpg',
      summary: 'Traditional Filipino woven container with lid for storage and travel.',
      details:
        'A tampipi is a rectangular woven container with a lid, historically used as a native suitcase for storing clothes and personal items. Today, it serves as eco-friendly storage, gift packaging, and sustainable food packaging.',
    },
    {
      title: 'Bayong',
      image:
        'bayong-img.jpg',
      summary: 'Handwoven traditional Filipino shopping and market bag.',
      details:
        'The bayong is a durable, eco-friendly handwoven bag perfect for shopping and market trips. Crafted from pandan leaves, it combines functionality with traditional craftsmanship.',
    },
    {
      title: 'Classy Bag',
      image:
        'classy-bag-img.jpg',
      summary: 'Stylish, durable, and trendy handbag for fashion and everyday use.',
      details:
        'A fashion-forward reusable handbag or tote featuring trendy designs and reinforced handles. Perfect for beach outings, shopping, or elevated everyday use with a focus on sustainability.',
    },
  ];

  selectedProduct = signal<Product | null>(null);

  openProduct(product: Product) {
    this.selectedProduct.set(product);
  }

  closeProduct() {
    this.selectedProduct.set(null);
  }
}
