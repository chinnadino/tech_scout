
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
    imageHint: 'foldable smartphone',
    rating: 4.7,
    popularity: 94,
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
    imageHint: 'pixel smartphone',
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
    id: 'oneplus-12',
    name: 'OnePlus 12',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 64999,
    imageUrl: 'https://picsum.photos/seed/op12/600/800',
    imageHint: 'oneplus phone',
    rating: 4.7,
    popularity: 90,
    specifications: {
      'Display': '6.82" ProXDR AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB / 16GB',
      'Storage': '256GB / 512GB',
      'Battery': '5400mAh',
      'Camera': '50MP Main + 64MP Telephoto',
      'OS': 'OxygenOS 14',
      'Weight': '220g'
    }
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    imageUrl: 'https://picsum.photos/seed/xi14/600/800',
    imageHint: 'xiaomi smartphone',
    rating: 4.8,
    popularity: 88,
    specifications: {
      'Display': '6.73" LTPO AMOLED, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '16GB',
      'Storage': '512GB',
      'Battery': '5000mAh',
      'Camera': '50MP Quad Leica Cameras',
      'OS': 'HyperOS',
      'Weight': '220g'
    }
  },
  {
    id: 'macbook-pro-m3',
    name: 'MacBook Pro 14 (M3 Pro)',
    category: 'Laptop',
    brand: 'Apple',
    price: 199900,
    imageUrl: 'https://picsum.photos/seed/mbp14/800/600',
    imageHint: 'macbook pro',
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
    id: 'macbook-air-m3',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    imageUrl: 'https://picsum.photos/seed/mba13/800/600',
    imageHint: 'macbook air',
    rating: 4.8,
    popularity: 96,
    specifications: {
      'Display': '13.6" Liquid Retina',
      'Processor': 'Apple M3 (8-core CPU)',
      'RAM': '8GB / 16GB / 24GB',
      'Storage': '256GB / 512GB / 1TB / 2TB',
      'Battery': '52.6Wh (Up to 18 hrs)',
      'Graphics': '8-core / 10-core GPU',
      'OS': 'macOS Sonoma',
      'Weight': '1.24kg'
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
    price: 174990,
    imageUrl: 'https://picsum.photos/seed/g14/800/600',
    imageHint: 'gaming laptop',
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
  },
  {
    id: 'hp-spectre-x360',
    name: 'HP Spectre x360 14',
    category: 'Laptop',
    brand: 'HP',
    price: 154999,
    imageUrl: 'https://picsum.photos/seed/hp-spec/800/600',
    imageHint: 'hp laptop',
    rating: 4.6,
    popularity: 82,
    specifications: {
      'Display': '14" 2.8K OLED Touch',
      'Processor': 'Intel Core Ultra 5 125H',
      'RAM': '16GB LPDDR5x',
      'Storage': '512GB Gen4 SSD',
      'Battery': '66Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Pro',
      'Weight': '1.45kg'
    }
  },
  {
    id: 'zenbook-14',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    imageUrl: 'https://picsum.photos/seed/zen/800/600',
    imageHint: 'asus laptop',
    rating: 4.5,
    popularity: 86,
    specifications: {
      'Display': '14" 3K OLED 120Hz',
      'Processor': 'Intel Core Ultra 5 125H',
      'RAM': '16GB LPDDR5x',
      'Storage': '1TB NVMe SSD',
      'Battery': '75Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Home',
      'Weight': '1.2kg'
    }
  }
];
