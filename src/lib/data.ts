
export type DeviceCategory = 'Smartphone' | 'Laptop';

export interface PurchaseLink {
  provider: 'Amazon' | 'Flipkart' | 'Official' | 'Reliance Digital' | 'Croma';
  url: string;
}

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  brand: string;
  price: number;
  specifications: Record<string, string | number>;
  rating: number;
  popularity: number;
  productUrl: string;
  purchaseLinks: PurchaseLink[];
}

export const MOCK_DEVICES: Device[] = [
  {
    id: 's24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 129999,
    rating: 4.8,
    popularity: 98,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=s24+ultra' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=s24%20ultra' }
    ],
    specifications: {
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits (peak)',
      'Display Size': '6.8 inches, 113.5 cm2',
      'Resolution': '1440 x 3120 pixels, 19.5:9 ratio (~505 ppi density)',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm) - Made for Galaxy',
      'CPU': '8-core (1x3.39GHz Cortex-X4 & 3x3.1GHz Cortex-A720 & 2x2.9GHz Cortex-A720 & 2x2.2GHz Cortex-A520)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (wide), 10 MP (telephoto), 50 MP (periscope), 12 MP (ultrawide)',
      'Selfie Camera': '12 MP, f/2.2, Dual Pixel PDAF',
      'Battery': '5000 mAh',
      'Charging': '45W wired, 15W wireless, 4.5W reverse wireless',
      'Build Material': 'Titanium frame, Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.3, NFC, UWB',
      'Dimensions': '162.3 x 79 x 8.6 mm',
      'Weight': '232 g'
    }
  },
  {
    id: 'iphone-15-pm',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    brand: 'Apple',
    price: 148900,
    rating: 4.9,
    popularity: 99,
    productUrl: 'https://www.apple.com/in/iphone-15-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-15-pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15+pro+max' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=iphone%2015%20pro%20max' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits (peak)',
      'Display Size': '6.7 inches, 110.2 cm2',
      'Resolution': '1290 x 2796 pixels, 19.5:9 ratio (~460 ppi density)',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17, upgradable to iOS 17.4',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'CPU': '6-core (2x3.78 GHz + 4x2.11 GHz)',
      'GPU': 'Apple GPU (6-core graphics)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB (NVMe)',
      'Main Camera': '48 MP (wide), 12 MP (periscope telephoto), 12 MP (ultrawide), TOF 3D LiDAR scanner',
      'Selfie Camera': '12 MP, f/1.9, SL 3D (depth/biometrics sensor)',
      'Battery': '4441 mAh',
      'Charging': '25W wired, 15W MagSafe',
      'Build Material': 'Titanium frame (grade 5), Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant',
      'Connectivity': 'Wi-Fi 6E, Bluetooth 5.3, NFC, UWB (v2)',
      'Dimensions': '159.9 x 76.7 x 8.3 mm',
      'Weight': '221 g'
    }
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 106999,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://store.google.com/in/product/pixel_8_pro',
    purchaseLinks: [
      { provider: 'Official', url: 'https://store.google.com/in/product/pixel_8_pro' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208%20pro' }
    ],
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, HDR10+, 2400 nits (peak)',
      'Display Size': '6.7 inches, 108.7 cm2',
      'Resolution': '1344 x 2992 pixels, 20:9 ratio (~489 ppi density)',
      'OS': 'Android 14',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'CPU': '9-core (1x3.0 GHz Cortex-X3 & 4x2.45 GHz Cortex-A715 & 4x2.15 GHz Cortex-A510)',
      'GPU': 'Immortalis-G715s MC10',
      'RAM': '12GB LPDDR5X',
      'Storage': '128GB / 256GB / 512GB (UFS 3.1)',
      'Main Camera': '50 MP (wide), 48 MP (telephoto), 48 MP (ultrawide)',
      'Selfie Camera': '10.5 MP, f/2.2, 20mm (ultrawide)',
      'Battery': '5050 mAh',
      'Charging': '30W wired, 23W wireless',
      'Build Material': 'Aluminum frame, Gorilla Glass Victus 2 back/front',
      'Water Resistance': 'IP68 dust/water resistant',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.3, NFC, UWB',
      'Dimensions': '162.6 x 76.5 x 8.8 mm',
      'Weight': '213 g'
    }
  },
  {
    id: 'macbook-pro-14-m3',
    name: 'MacBook Pro 14 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 169900,
    rating: 4.8,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+pro+m3' },
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=macbook%20pro%20m3' }
    ],
    specifications: {
      'Display Type': 'Liquid Retina XDR, 120Hz, 1600 nits peak',
      'Resolution': '3024 x 1964 pixels',
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': '8GB / 16GB / 24GB Unified',
      'Storage': '512GB / 1TB / 2TB SSD',
      'Battery': '70-watt-hour, Up to 22 hrs',
      'Ports': '2x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '1.55 kg'
    }
  },
  {
    id: 'rog-zephyrus-g14-2024',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+zephyrus+g14+2024' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=rog%20zephyrus%20g14%202024' }
    ],
    specifications: {
      'Display': '14" 3K OLED, 120Hz, G-Sync',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA GeForce RTX 4060 / 4070',
      'RAM': '16GB / 32GB LPDDR5X',
      'Storage': '1TB NVMe Gen4',
      'Weight': '1.50 kg'
    }
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 64999,
    rating: 4.7,
    popularity: 92,
    productUrl: 'https://www.oneplus.in/12',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.oneplus.in/12/buy' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=oneplus%2012' }
    ],
    specifications: {
      'Display Type': 'LTPO AMOLED, 1B colors, 120Hz, Dolby Vision, HDR10+, 4500 nits',
      'Display Size': '6.82 inches',
      'Resolution': '1440 x 3168 pixels (~510 ppi density)',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50 MP (LYT-808) + 64 MP (Periscope) + 48 MP (Ultrawide)',
      'Battery': '5400 mAh',
      'Charging': '100W wired, 50W wireless',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.4, NFC, IR Blaster',
      'Build Material': 'Aluminum frame, Gorilla Glass Victus 2 front, Gorilla Glass back',
      'Weight': '220 g'
    }
  }
];
