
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
    id: 'iphone-15-pm',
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
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 106999,
    imageUrl: 'https://picsum.photos/seed/p8p/600/800',
    imageHint: 'pixel smartphone',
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
    id: 'oneplus-12',
    name: 'OnePlus 12',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 64999,
    imageUrl: 'https://picsum.photos/seed/op12/600/800',
    imageHint: 'oneplus phone',
    rating: 4.7,
    popularity: 92,
    productUrl: 'https://www.oneplus.in/12',
    specifications: {
      'Display': '6.82" ProXDR Display, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB / 16GB',
      'Storage': '256GB / 512GB',
      'Battery': '5400mAh',
      'Camera': '50MP Main + 64MP Periscope',
      'OS': 'OxygenOS 14',
      'Weight': '220g'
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
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 70900,
    imageUrl: 'https://picsum.photos/seed/ip15/600/800',
    imageHint: 'iphone 15',
    rating: 4.7,
    popularity: 96,
    productUrl: 'https://www.apple.com/in/shop/buy-iphone/iphone-15',
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A16 Bionic chip',
      'RAM': '6GB',
      'Storage': '128GB / 256GB / 512GB',
      'Battery': '3349mAh',
      'Camera': '48MP Main + 12MP Ultra Wide',
      'OS': 'iOS 17',
      'Weight': '171g'
    }
  },
  {
    id: 'xiaomi-14-u',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    imageUrl: 'https://picsum.photos/seed/xi14/600/800',
    imageHint: 'xiaomi smartphone',
    rating: 4.8,
    popularity: 88,
    productUrl: 'https://www.mi.com/in/product/xiaomi-14-ultra/',
    specifications: {
      'Display': '6.73" LTPO AMOLED, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '16GB',
      'Storage': '512GB',
      'Battery': '5000mAh',
      'Camera': '50MP Quad Camera (Leica)',
      'OS': 'Xiaomi HyperOS',
      'Weight': '219.8g'
    }
  },
  {
    id: 'nothing-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    imageUrl: 'https://picsum.photos/seed/np2/600/800',
    imageHint: 'nothing phone',
    rating: 4.5,
    popularity: 82,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    specifications: {
      'Display': '6.7" LTPO OLED, 120Hz',
      'Processor': 'Snapdragon 8+ Gen 1',
      'RAM': '8GB / 12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Battery': '4700mAh',
      'Camera': '50MP Dual Camera',
      'OS': 'Nothing OS 2.5',
      'Weight': '201.2g'
    }
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14 (M3 Pro)',
    category: 'Laptop',
    brand: 'Apple',
    price: 199900,
    imageUrl: 'https://picsum.photos/seed/mbp14/800/600',
    imageHint: 'macbook pro',
    rating: 4.9,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    specifications: {
      'Display': '14.2" Liquid Retina XDR',
      'Processor': 'Apple M3 Pro (11-core CPU)',
      'RAM': '18GB Unified Memory',
      'Storage': '512GB SSD',
      'Battery': 'Up to 18 hrs',
      'Graphics': '14-core GPU',
      'OS': 'macOS Sonoma',
      'Weight': '1.61kg'
    }
  },
  {
    id: 'macbook-air-13',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    imageUrl: 'https://picsum.photos/seed/mba13/800/600',
    imageHint: 'macbook air',
    rating: 4.8,
    popularity: 97,
    productUrl: 'https://www.apple.com/in/macbook-air/',
    specifications: {
      'Display': '13.6" Liquid Retina',
      'Processor': 'Apple M3 (8-core CPU)',
      'RAM': '8GB / 16GB / 24GB',
      'Storage': '256GB / 512GB / 1TB / 2TB',
      'Battery': 'Up to 18 hrs',
      'Graphics': '8 or 10-core GPU',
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
  },
  {
    id: 'rog-g14',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    imageUrl: 'https://picsum.photos/seed/g14/800/600',
    imageHint: 'gaming laptop',
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    specifications: {
      'Display': '14" 3K OLED, 120Hz',
      'Processor': 'AMD Ryzen 9 8945HS',
      'RAM': '16GB / 32GB LPDDR5X',
      'Storage': '1TB SSD',
      'Battery': '73Wh',
      'Graphics': 'RTX 4060 / 4070',
      'OS': 'Windows 11 Home',
      'Weight': '1.50kg'
    }
  },
  {
    id: 'hp-spectre',
    name: 'HP Spectre x360 14',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    imageUrl: 'https://picsum.photos/seed/hp-spec/800/600',
    imageHint: 'hp laptop',
    rating: 4.6,
    popularity: 84,
    productUrl: 'https://www.hp.com/in-en/shop/hp-spectre-x360-2-in-1-laptop-14-eu0556tu-9r3n2pa.html',
    specifications: {
      'Display': '14" 2.8K OLED Touch',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '32GB LPDDR5x',
      'Storage': '1TB / 2TB SSD',
      'Battery': '71Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Pro',
      'Weight': '1.45kg'
    }
  },
  {
    id: 'lenovo-yoga',
    name: 'Lenovo Yoga Slim 7i',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 104990,
    imageUrl: 'https://picsum.photos/seed/yoga/800/600',
    imageHint: 'lenovo laptop',
    rating: 4.4,
    popularity: 80,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/yoga-slim-7i-gen-9-(14-inch-intel)/len101y0044',
    specifications: {
      'Display': '14" WUXGA OLED',
      'Processor': 'Intel Core Ultra 5 125H',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB / 1TB SSD',
      'Battery': '65Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Home',
      'Weight': '1.39kg'
    }
  },
  {
    id: 'asus-zenbook-14',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 96990,
    imageUrl: 'https://picsum.photos/seed/zen/800/600',
    imageHint: 'asus laptop',
    rating: 4.5,
    popularity: 86,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/',
    specifications: {
      'Display': '14" 3K OLED, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB / 1TB SSD',
      'Battery': '75Wh',
      'Graphics': 'Intel Arc Graphics',
      'OS': 'Windows 11 Home',
      'Weight': '1.20kg'
    }
  },
  {
    id: 'surface-laptop-7',
    name: 'Surface Laptop 7',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 116999,
    imageUrl: 'https://picsum.photos/seed/surf/800/600',
    imageHint: 'surface laptop',
    rating: 4.4,
    popularity: 78,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    specifications: {
      'Display': '13.8" or 15" PixelSense',
      'Processor': 'Snapdragon X Elite',
      'RAM': '16GB / 32GB / 64GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': 'Up to 20 hrs',
      'Graphics': 'Qualcomm Adreno GPU',
      'OS': 'Windows 11 Home',
      'Weight': '1.34kg'
    }
  }
];
