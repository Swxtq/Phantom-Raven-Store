import { Product, Category } from '../types/types';

export const categories: Category[] = [
  {
    id: 'gaming-mice',
    name: 'Gaming Mice',
    description: 'High-precision gaming mice for competitive gamers',
    icon: '🖱️'
  },
  {
    id: 'gaming-keyboards',
    name: 'Mechanical Keyboards',
    description: 'Responsive and durable mechanical keyboards',
    icon: '⌨️'
  },
  {
    id: 'gaming-headsets',
    name: 'Gaming Headsets',
    description: 'Immersive audio experience for gamers',
    icon: '🎧'
  },
  {
    id: 'gaming-monitors',
    name: 'Gaming Monitors',
    description: 'High refresh rate displays for smooth gameplay',
    icon: '🖥️'
  }
];

export const products: Product[] = [
  // Gaming Mice
  {
    id: 1,
    name: 'Razer Viper Ultimate',
    price: 149.99,
    description: 'Wireless gaming mouse with industry-leading technology',
    category: 'gaming-mice',
    brand: 'Razer',
    image: 'https://m.media-amazon.com/images/I/6157EeRHinL._AC_SL1500_.jpg',
    rating: 4.8,
    stock: 50,
    features: [
      'Wireless',
      'Optical Sensor',
      'RGB Lighting',
      'Lightweight Design'
    ],
    specs: {
      'Sensor': 'Focus+ 20K DPI Optical Sensor',
      'Weight': '74g',
      'Battery Life': 'Up to 70 hours',
      'Connectivity': 'Wireless/Wired'
    },
    featured: true,
  },
  {
    id: 2,
    name: 'Logitech G Pro Wireless',
    price: 129.99,
    description: 'Professional-grade wireless gaming mouse',
    category: 'gaming-mice',
    brand: 'Logitech',
    image: 'https://example.com/logitech-g-pro.jpg',
    rating: 4.7,
    stock: 40,
    features: [
      'Wireless',
      'HERO Sensor',
      'Ambidextrous Design',
      'Lightweight'
    ],
    specs: {
      'Sensor': 'HERO 25K',
      'Weight': '80g',
      'Battery Life': '48 hours',
      'Connectivity': 'Wireless/Wired'
    }
  },
  // Gaming Keyboards
  {
    id: 3,
    name: 'Corsair K70 RGB MK.2',
    price: 169.99,
    description: 'Mechanical gaming keyboard with Cherry MX switches',
    category: 'gaming-keyboards',
    brand: 'Corsair',
    image: 'https://assets.corsair.com/image/upload/c_pad,q_85,h_1100,w_1100,f_auto/products/Gaming-Keyboards/CH-9109012-NA/Gallery/K70_RGB_MK2_02.webp',
    rating: 4.6,
    stock: 30,
    features: [
      'Mechanical Switches',
      'Per-Key RGB Lighting',
      'Aluminum Frame',
      'Media Controls'
    ],
    specs: {
      'Switch Type': 'Cherry MX Red',
      'Backlight': 'RGB',
      'Material': 'Aluminum',
      'Additional': 'Dedicated Media Keys'
    }
  },
  {
    id: 4,
    name: 'Razer BlackWidow V3 Pro',
    price: 229.99,
    description: 'Wireless mechanical gaming keyboard',
    category: 'gaming-keyboards',
    brand: 'Razer',
    image: 'https://example.com/razer-blackwidow.jpg',
    rating: 4.5,
    stock: 25,
    features: [
      'Wireless',
      'Mechanical Switches',
      'Chroma RGB',
      'Programmable Keys'
    ],
    specs: {
      'Switch Type': 'Razer Green',
      'Backlight': 'Chroma RGB',
      'Connectivity': 'Wireless/Wired',
      'Battery Life': 'Up to 192 hours'
    }
  },
  // Gaming Headsets
  {
    id: 5,
    name: 'SteelSeries Arctis Pro Wireless',
    price: 329.99,
    description: 'High-fidelity gaming headset with wireless transmitter',
    category: 'gaming-headsets',
    brand: 'SteelSeries',
    image: 'https://m.media-amazon.com/images/I/61BpJ-+2UGL._AC_SL1500_.jpg',
    rating: 4.9,
    stock: 20,
    features: [
      'Wireless',
      'Hi-Res Audio',
      'Dual Battery System',
      'ClearCast Microphone'
    ],
    specs: {
      'Connectivity': 'Wireless',
      'Audio': 'Hi-Res',
      'Microphone': 'Noise-Cancelling',
      'Battery': 'Dual Batteries'
    }
  },
  {
    id: 6,
    name: 'Astro A50 Wireless',
    price: 299.99,
    description: 'Wireless gaming headset with base station',
    category: 'gaming-headsets',
    brand: 'Astro',
    image: 'https://example.com/astro-a50.jpg',
    rating: 4.7,
    stock: 15,
    features: [
      'Wireless',
      'Dolby Atmos',
      'Base Station',
      'Comfortable Design'
    ],
    specs: {
      'Connectivity': 'Wireless',
      'Audio': 'Dolby Atmos',
      'Platform': 'Multi-Platform',
      'Battery Life': 'Up to 15 hours'
    }
  },
  // Gaming Monitors
  {
    id: 7,
    name: 'Alienware 27" Gaming Monitor',
    price: 699.99,
    description: 'High refresh rate gaming monitor with G-Sync',
    category: 'gaming-monitors',
    brand: 'Alienware',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRidpQlILRbyB-6HpJdpihMw420zz0GXO_9XfYy3MxsoBuNgWA_7G7eBG4IB1Bx3uJmk4Q&usqp=CAU',
    rating: 4.8,
    stock: 10,
    features: [
      'IPS Panel',
      'G-Sync Compatible',
      '240Hz Refresh Rate',
      'HDR Support'
    ],
    specs: {
      'Size': '27 inches',
      'Resolution': '2560 x 1440',
      'Refresh Rate': '240Hz',
      'Response Time': '1ms'
    }
  },
  {
    id: 8,
    name: 'LG UltraGear Gaming Monitor',
    price: 549.99,
    description: 'High-performance gaming monitor with NANO IPS',
    category: 'gaming-monitors',
    brand: 'LG',
    image: 'https://example.com/lg-ultragear.jpg',
    rating: 4.6,
    stock: 20,
    features: [
      'NANO IPS', '144Hz Refresh Rate',
      'HDR10',
      '1ms Response Time'
    ],
    specs: {
      'Size': '27 inches',
      'Resolution': '2560 x 1440',
      'Refresh Rate': '144Hz',
      'Response Time': '1ms'
    }
  }
  // Add more gaming products as needed
];