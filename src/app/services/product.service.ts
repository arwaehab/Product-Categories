import { Injectable } from '@angular/core';
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image?: string;
  imageAlt?: string;
}

@Injectable({providedIn: 'root'})

export class ProductService {

  private products: Product[] = [
    // Electonics (3)
    {
      id: 1,
      name: 'Iphone 15 pro max',
      price: 500,
      description: 'Apple flagship 2023 smartphone, featuring a 6.7-inch Super Retina XDR display, the A17 Pro chip for top-tier performance, and a titanium frame that’s lighter and more durable than previous models. It includes an advanced triple-camera system with up to 5x telephoto zoom (exclusive to the Pro Max)',
      category: 'Electronics',
      image: 'https://i.pinimg.com/736x/d0/5a/ee/d05aee6494c914687bd9f618f261acf7.jpg',
      imageAlt: 'Two modern Android smartphones on a light background with colorful home screens'
    },
    {
      id: 2,
      name: 'Apple Ipads',
      price: 12000,
      description: ' Apple versatile tablet designed for work, creativity, and entertainment. It features a thin, lightweight design with a high-resolution Retina display for sharp visuals, runs on iPadOS for smooth multitasking, and is powered by fast Apple chips for responsive performance.',
      category: 'Electronics',
      image: 'https://i.pinimg.com/1200x/ba/c4/4f/bac44f9a464e3dbff61b0303527adb32.jpg',
      imageAlt: ' Apple ipad on a clean desk'
    },
    {
      id: 3,
      name: 'The RoseGold Macbook',
      price: 20000,
      description: 'the MacBook is Apple premium laptop line, known for its sleek, lightweight design and high-resolution Retina display that delivers vibrant colors and sharp detail.',
      category: 'Electronics',
      image: 'https://i.pinimg.com/1200x/a7/d2/ab/a7d2ab5fbfe4a2180cf9848a5362280c.jpg',
      imageAlt: 'open Apple macbook on a clean desk'
    },

    // Books (3)
    {
      id: 4,
      name: 'All the bright places',
      price: 12,
      description: 'A heartfelt YA novel about Violet and Finch, two teens battling personal struggles who meet unexpectedly and embark on a journey that changes their lives, exploring love, loss, and mental health.',
      category: 'Books',
      image: 'https://i.pinimg.com/1200x/de/3f/fe/de3ffe1b1558bc78d77e2cf8a76e68b1.jpg',
      imageAlt: 'sad book'
    },

    {
      id: 5,
      name: 'Powerless, Powerful, Reckless',
      price: 40,
      description: 'A thrilling YA fantasy trilogy set in a kingdom divided between magical Elites and powerless Ordinaries, following Paedyn Gray as she hides her true identity, survives deadly trials, sparks a rebellion, and navigates dangerous loyalties, love, and betrayal.',
      category: 'Books',
      image: 'https://i.pinimg.com/736x/26/fc/e3/26fce359d168b87141d7d15a24775def.jpg',
      imageAlt: 'Several open paperback books on a marble surface with a pink peony and small white flowers'
    },

    {
      id: 6,
      name: 'Adventure Books',
      price: 60,
      description: 'A whimsical fantasy about Evangeline Fox, who makes a dangerous bargain with the charming Prince of Hearts to save her first love—only to find herself entangled in magic, lies, and a deadly game where happily-ever-afters come at a price.',
      category: 'Books',
      image: 'https://i.pinimg.com/736x/99/01/17/9901179bc8f55d195e996d8f4fc5f3fa.jpg', 
      imageAlt: 'Open paperback book with warm string lights on a wooden table'
    },


    // Clothing (3)
  {
  id: 7,
  name: 'Bomber Zara Jacket',
  price: 50,
  description: 'Bomber-style jacket with a round neck and long sleeves. Featuring double welt front pockets, elastic trims and a zip-up front.',
  category: 'Clothing',
  image: 'https://i.pinimg.com/736x/c6/1d/22/c61d22113d7b4786b440e42cc0f30654.jpg',
  imageAlt: 'Bomber-style jacket'
},
{
  id: 8,
  name: 'Zara winter jacket',
  price: 70,
  description: 'Navy-blue comfy jacket with pockets and gold details ',
  category: 'Clothing',
  image: 'https://i.pinimg.com/736x/fb/ec/90/fbec90c26d4d9623be8f5abf59807004.jpg',
  imageAlt: 'Navy blue jacket styled with gold details'
},
{
  id: 9,
  name: 'Ralph Lauren polo t-shirt',
  price: 20,
  description: 'Cotton Polo T-shirt for everyday comfort.',
  category: 'Clothing',
  image: 'https://i.pinimg.com/1200x/89/86/a7/8986a74071ba273621de89582e1d54bb.jpg',
  imageAlt: 'T-shirt for everday comfort'
}

  ];

  getCategories(): string[] {
    return Array.from(new Set(this.products.map(p => p.category)));
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
