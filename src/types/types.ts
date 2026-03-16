export interface Category {
    id: string;
    name: string;
    description: string;
    icon: string;
  }
  
  export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    category: string;
    brand: string;
    image: string;
    rating: number;
    stock: number;
    features: string[];
    featured?: boolean;
    specs: {
      [key: string]: string;
    };
  }
  
  export interface CartItem extends Product {
    quantity: number;
  }
  
  export interface User {
    id: string;
    name: string;
    email: string;
  }