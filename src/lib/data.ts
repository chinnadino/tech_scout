
export type DeviceCategory = 'Smartphone' | 'Laptop';

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  brand: string;
  price: number;
  imageUrl: string;
  specifications: Record<string, string | number>;
  rating: number;
  popularity: number;
}

export const MOCK_DEVICES: Device[] = [
  {
    id: 's24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 1299,
    imageUrl: 'https://picsum.photos/seed/s24u/600/800',
    rating: 4.8,
    popularity: 98,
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
    price: 1199,
    imageUrl: 'https://picsum.photos/seed/ip15p/600/800',
    rating: 4.9,
    popularity: 99,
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
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 999,
    imageUrl: 'https://picsum.photos/seed/p8p/600/800',
    rating: 4.6,
    popularity: 85,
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
    price: 1999,
    imageUrl: 'https://picsum.photos/seed/mbp14/800/600',
    rating: 4.9,
    popularity: 95,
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
    price: 1299,
    imageUrl: 'https://picsum.photos/seed/xps13/800/600',
    rating: 4.5,
    popularity: 88,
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
  },
  {
    id: 'rog-zephyrus-g14',
    name: 'ASUS ROG Zephyrus G14',
    category: 'Laptop',
    brand: 'ASUS',
    price: 1599,
    imageUrl: 'https://picsum.photos/seed/g14/800/600',
    rating: 4.7,
    popularity: 92,
    specifications: {
      'Display': '14" QHD+ 165Hz Nebula Display',
      'Processor': 'AMD Ryzen 9 7940HS',
      'RAM': '16GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Battery': '76Wh',
      'Graphics': 'NVIDIA RTX 4060 8GB',
      'OS': 'Windows 11 Home',
      'Weight': '1.72kg'
    }
  }
];
