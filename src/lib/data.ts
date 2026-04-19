
export type DeviceCategory = 'Smartphone' | 'Laptop';

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  brand: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  specifications: Record<string, string | number>;
  rating: number;
  popularity: number;
  productUrl: string;
}

export const MOCK_DEVICES: Device[] = [
  {
    id: 's24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 129999,
    imageUrl: 'https://picsum.photos/seed/s24u/600/800',
    imageHint: 'samsung smartphone',
    rating: 4.8,
    popularity: 98,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/',
    specifications: {
      'Display': '6.8" Dynamic AMOLED 2X, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': '5000mAh',
      'Camera': '200MP Main + 50MP Periscope',
      'OS': 'Android 14',
      'Weight': '232g'
    }
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    brand: 'Apple',
    price: 148900,
    imageUrl: 'https://picsum.photos/seed/ip15p/600/800',
    imageHint: 'iphone smartphone',
    rating: 4.9,
    popularity: 99,
    productUrl: 'https://www.apple.com/in/iphone-15-pro/',
    specifications: {
      'Display': '6.7" Super Retina XDR, ProMotion',
      'Processor': 'A17 Pro chip',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': '4441mAh',
      'Camera': '48MP Main + 12MP Ultra Wide',
      'OS': 'iOS 17',
      'Weight': '221g'
    }
  },
  {
    id: 'z-fold-6',
    name: 'Galaxy Z Fold 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 164999,
    imageUrl: 'https://picsum.photos/seed/fold6/600/800',
    imageHint: 'foldable phone',
    rating: 4.7,
    popularity: 94,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/',
    specifications: {
      'Display': '7.6" Main + 6.3" Cover AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': '4400mAh',
      'Camera': '50MP + 12MP + 10MP',
      'OS': 'Android 14',
      'Weight': '239g'
    }
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 106999,
    imageUrl: 'https://picsum.photos/seed/p8p/600/800',
    imageHint: 'pixel phone',
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://store.google.com/in/product/pixel_8_pro',
    specifications: {
      'Display': '6.7" LTPO OLED, 120Hz',
      'Processor': 'Google Tensor G3',
      'RAM': '12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Battery': '5050mAh',
      'Camera': '50MP Main + 48MP Wide',
      'OS': 'Android 14',
      'Weight': '213g'
    }
  },
  {
    id: 'macbook-pro-m3',
    name: 'MacBook Pro 14 (M3 Pro)',
    category: 'Laptop',
    brand: 'Apple',
    price: 199900,
    imageUrl: 'https://picsum.photos/seed/mbp14/800/600',
    imageHint: 'macbook laptop',
    rating: 4.9,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    specifications: {
      'Display': '14.2" Liquid Retina XDR',
      'Processor': 'Apple M3 Pro (11-core CPU)',
      'RAM': '18GB Unified Memory',
      'Storage': '512GB SSD',
      'Battery': '72.4Wh (Up to 18 hrs)',
      'Graphics': '14-core GPU',
      'OS': 'macOS Sonoma',
      'Weight': '1.61kg'
    }
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13 (2024)',
    category: 'Laptop',
    brand: 'Dell',
    price: 139990,
    imageUrl: 'https://picsum.photos/seed/xps13/800/600',
    imageHint: 'dell laptop',
    rating: 4.5,
    popularity: 88,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop',
    specifications: {
      'Display': '13.4" FHD+ InfinityEdge',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '16GB LPDDR5x',
      'Storage': '512GB NVMe SSD',
      'Battery': '55Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Home',
      'Weight': '1.19kg'
    }
  }
];
