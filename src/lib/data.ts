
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
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits',
      'Display Size': '6.8 inches',
      'Resolution': '1440 x 3120 pixels',
      'PPI': '505 ppi',
      'Refresh Rate': '1-120Hz Adaptive',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy (4 nm)',
      'CPU': 'Octa-core (1x3.39GHz Cortex-X4 & 3x3.1GHz & 2x2.9GHz & 2x2.2GHz)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (f/1.7, Wide) + 50 MP (Periscope Telephoto) + 10 MP (Telephoto) + 12 MP (Ultrawide)',
      'Selfie Camera': '12 MP, f/2.2',
      'Video Recording': '8K@24/30fps, 4K@30/60/120fps',
      'Battery': '5000 mAh',
      'Charging Speed': '45W Wired, 15W Wireless, 4.5W Reverse Wireless',
      'Build': 'Titanium Frame, Glass Front/Back',
      'Weight': '232 g',
      'Dimensions': '162.3 x 79 x 8.6 mm',
      'Water Resistance': 'IP68',
      'NFC': 'Yes',
      'Ports': 'USB Type-C 3.2, DisplayPort 1.2'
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
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=iphone%2015%20pro%20max' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, 2000 nits',
      'Display Size': '6.7 inches',
      'Resolution': '1290 x 2796 pixels',
      'PPI': '460 ppi',
      'Refresh Rate': 'ProMotion 1-120Hz',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17 (Upgradable to iOS 18)',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'CPU': 'Hexa-core (2x3.78GHz + 4x2.11GHz)',
      'GPU': 'Apple GPU (6-core graphics)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB (NVMe)',
      'Main Camera': '48 MP (Wide) + 12 MP (5x Telephoto) + 12 MP (Ultrawide) + TOF 3D LiDAR',
      'Selfie Camera': '12 MP, f/1.9',
      'Video Recording': '4K@24/25/30/60fps, ProRes, Log support',
      'Battery': '4441 mAh',
      'Charging Speed': '25W Wired, 15W MagSafe',
      'Build': 'Titanium Frame (Grade 5), Glass Front/Back',
      'Weight': '221 g',
      'Dimensions': '159.9 x 76.7 x 8.3 mm',
      'Water Resistance': 'IP68',
      'Ports': 'USB Type-C 3.0 (10Gbps)'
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
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208%20pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=pixel+8+pro' }
    ],
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, HDR10+, 2400 nits',
      'Display Size': '6.7 inches',
      'Resolution': '1344 x 2992 pixels',
      'PPI': '489 ppi',
      'OS': 'Android 14',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'CPU': 'Nona-core (1x3.0GHz & 4x2.45GHz & 4x2.15GHz)',
      'GPU': 'Immortalis-G715s MC10',
      'RAM': '12GB LPDDR5X',
      'Storage': '128GB / 256GB / 512GB',
      'Main Camera': '50 MP (Wide) + 48 MP (Telephoto) + 48 MP (Ultrawide)',
      'Selfie Camera': '10.5 MP, f/2.2',
      'Battery': '5050 mAh',
      'Charging Speed': '30W Wired, 23W Wireless',
      'Build': 'Aluminum Frame, Glass Front/Back',
      'Weight': '213 g',
      'NFC': 'Yes',
      'Water Resistance': 'IP68'
    }
  },
  {
    id: 'macbook-pro-14-m3',
    name: 'MacBook Pro 14 (M3 Max)',
    category: 'Laptop',
    brand: 'Apple',
    price: 349900,
    rating: 4.9,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+pro+m3+max' }
    ],
    specifications: {
      'Display Type': 'Liquid Retina XDR, 120Hz, 1600 nits Peak',
      'Display Size': '14.2 inches',
      'Resolution': '3024 x 1964 pixels',
      'PPI': '254 ppi',
      'Processor': 'Apple M3 Max (14-core CPU)',
      'Graphics': '30-core GPU',
      'Memory': '36GB Unified Memory (Configurable to 128GB)',
      'Storage': '1TB SSD (Configurable up to 8TB)',
      'Battery': '72.4-watt-hour LiPo',
      'Battery Life': 'Up to 18 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '1.62 kg',
      'OS': 'macOS Sonoma',
      'Build': 'Aluminum Unibody'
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
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12' }
    ],
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, Dolby Vision, 4500 nits',
      'Display Size': '6.82 inches',
      'Resolution': '1440 x 3168 pixels',
      'PPI': '510 ppi',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50 MP (Wide) + 64 MP (Periscope Telephoto) + 48 MP (Ultrawide)',
      'Selfie Camera': '32 MP, f/2.4',
      'Battery': '5400 mAh',
      'Charging Speed': '100W Wired (100% in 26 min), 50W Wireless',
      'Weight': '220 g',
      'Build': 'Aluminum Frame, Gorilla Glass Victus 2',
      'Water Resistance': 'IP65'
    }
  },
  {
    id: 'rog-g14-2024',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+zephyrus+g14+2024' }
    ],
    specifications: {
      'Display': '14" 3K (2880 x 1800) OLED, 120Hz, 0.2ms',
      'Resolution': '2880 x 1800 pixels',
      'Processor': 'AMD Ryzen 9 8945HS (8-core/16-thread)',
      'Graphics': 'NVIDIA GeForce RTX 4070 (90W TGP)',
      'RAM': '32GB LPDDR5X-6400',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Battery': '73Whrs, 4S1P, 4-cell Li-ion',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '1.50 kg',
      'OS': 'Windows 11 Home',
      'Build': 'CNC Aluminum Chassis',
      'Thermal System': 'ROG Intelligent Cooling with Liquid Metal'
    }
  },
  {
    id: 'z-fold-6',
    name: 'Galaxy Z Fold 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 164999,
    rating: 4.7,
    popularity: 88,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/buy/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+z+fold+6' }
    ],
    specifications: {
      'Main Display': '7.6" Foldable Dynamic AMOLED 2X, 120Hz, 2600 nits',
      'Cover Display': '6.3" Dynamic AMOLED 2X, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB',
      'Main Camera': '50 MP + 10 MP + 12 MP',
      'Selfie Camera': '10 MP (Cover) + 4 MP (Under-display)',
      'Weight': '239 g',
      'Water Resistance': 'IP48 (Water resistant, not dust resistant)',
      'Battery': '4400 mAh',
      'S-Pen Support': 'Yes (Fold Edition)'
    }
  },
  {
    id: 'mba-13-m3',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    rating: 4.7,
    popularity: 97,
    productUrl: 'https://www.apple.com/in/macbook-air/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-air/13-inch-m3' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+air+m3' }
    ],
    specifications: {
      'Display': '13.6" Liquid Retina Display, 500 nits',
      'Resolution': '2560 x 1664 pixels',
      'Processor': 'Apple M3 (8-core CPU, 8-core/10-core GPU)',
      'Memory': '8GB / 16GB / 24GB Unified',
      'Storage': '256GB / 512GB / 1TB / 2TB SSD',
      'Battery': 'Up to 18 hours Apple TV playback',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '1.24 kg',
      'Ports': '2x Thunderbolt, MagSafe 3',
      'OS': 'macOS'
    }
  },
  {
    id: 'oneplus-open',
    name: 'OnePlus Open',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 139999,
    rating: 4.8,
    popularity: 82,
    productUrl: 'https://www.oneplus.in/open',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.oneplus.in/open/buy' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+open' }
    ],
    specifications: {
      'Main Display': '7.82" LTPO3 Flexi-fluid AMOLED, 120Hz, 2800 nits',
      'Cover Display': '6.31" LTPO3 Super Fluid AMOLED, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2 (4 nm)',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB (UFS 4.0)',
      'Camera': '48 MP (Wide) + 64 MP (3x Telephoto) + 48 MP (Ultrawide) Hasselblad',
      'Battery': '4805 mAh',
      'Charging': '67W Wired',
      'Weight': '239 g',
      'Build': 'Titanium alloy, carbon fiber'
    }
  },
  {
    id: 'zenbook-duo-2024',
    name: 'ASUS Zenbook Duo (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 159990,
    rating: 4.7,
    popularity: 82,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-duo-2024-ux8406/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-duo-2024-ux8406/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=zenbook+duo+2024' }
    ],
    specifications: {
      'Dual Display': '2x 14" 3K (2880 x 1800) OLED, 120Hz, 500 nits',
      'Processor': 'Intel Core Ultra 9 185H',
      'AI NPU': 'Intel AI Boost',
      'Graphics': 'Intel Arc Graphics',
      'RAM': '32GB LPDDR5X',
      'Storage': '1TB / 2TB PCIe 4.0 SSD',
      'Battery': '75Whrs',
      'Weight': '1.35 kg (Laptop only)',
      'Keyboard': 'Detachable Full-size ErgoSense'
    }
  },
  {
    id: 'nothing-phone-2a-plus',
    name: 'Nothing Phone (2a) Plus',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 27999,
    rating: 4.6,
    popularity: 94,
    productUrl: 'https://in.nothing.tech/pages/phone-2a-plus',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202a%20plus' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=nothing+phone+2a+plus' }
    ],
    specifications: {
      'Display': '6.7" AMOLED, 120Hz, 1300 nits peak',
      'Chipset': 'Dimensity 7350 Pro 5G (4 nm)',
      'RAM': '8GB / 12GB LPDDR5',
      'Main Camera': '50 MP (Wide) + 50 MP (Ultrawide)',
      'Selfie Camera': '50 MP (capable of 4K recording)',
      'Glyph Interface': '3-LED layout with light strips',
      'Battery': '5000 mAh',
      'Charging': '50W Wired',
      'Weight': '190 g'
    }
  },
  {
    id: 'dell-xps-13-9340',
    name: 'Dell XPS 13 (9340)',
    category: 'Laptop',
    brand: 'Dell',
    price: 184990,
    rating: 4.5,
    popularity: 80,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=dell+xps+13+9340' }
    ],
    specifications: {
      'Display': '13.4" FHD+ or QHD+ or OLED Touch',
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'Intel Arc Graphics',
      'RAM': '16GB / 32GB LPDDR5x',
      'Storage': '512GB / 1TB SSD',
      'Build': 'Machined Aluminum',
      'Weight': '1.19 kg',
      'Ports': '2x Thunderbolt 4 (USB Type-C)',
      'OS': 'Windows 11 Home'
    }
  },
  {
    id: 'moto-edge-50-ultra',
    name: 'Motorola Edge 50 Ultra',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 54999,
    rating: 4.7,
    popularity: 88,
    productUrl: 'https://www.motorola.in/smartphones-motorola-edge-50-ultra/p',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=motorola%20edge%2050%20ultra' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+edge+50+ultra' }
    ],
    specifications: {
      'Display': '6.7" 1.5K pOLED, 144Hz, 2500 nits',
      'Chipset': 'Snapdragon 8s Gen 3 (4 nm)',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '512GB (UFS 4.0)',
      'Main Camera': '50 MP + 64 MP (3x Periscope) + 50 MP (Ultrawide)',
      'Selfie Camera': '50 MP, f/1.9',
      'Charging': '125W Wired, 50W Wireless',
      'Build': 'Wood or Vegan Leather back, Aluminum frame',
      'Water Resistance': 'IP68',
      'Weight': '197 g'
    }
  },
  {
    id: 'hp-victus-15-2024',
    name: 'HP Victus 15 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 74990,
    rating: 4.2,
    popularity: 85,
    productUrl: 'https://www.hp.com/in-en/shop/victus-laptops',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+victus+15+2024' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=hp%20victus%2015%202024' }
    ],
    specifications: {
      'Display': '15.6" FHD (1920 x 1080), 144Hz',
      'Processor': 'Intel Core i5-13420H',
      'Graphics': 'NVIDIA GeForce RTX 4050 (75W)',
      'RAM': '16GB DDR4-3200',
      'Storage': '512GB PCIe Gen4 NVMe M.2 SSD',
      'Weight': '2.29 kg',
      'Wireless': 'Wi-Fi 6, Bluetooth 5.3',
      'OS': 'Windows 11'
    }
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    category: 'Smartphone',
    brand: 'Apple',
    price: 59900,
    rating: 4.6,
    popularity: 92,
    productUrl: 'https://www.apple.com/in/iphone-14/',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=iphone%2014' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+14' }
    ],
    specifications: {
      'Display': '6.1" Super Retina XDR OLED',
      'Chipset': 'Apple A15 Bionic (5 nm)',
      'RAM': '6GB',
      'Camera': '12 MP (Wide) + 12 MP (Ultrawide)',
      'Weight': '172 g',
      'OS': 'iOS 16 (Upgradable)',
      'Water Resistance': 'IP68'
    }
  },
  {
    id: 'lenovo-legion-5i-gen9',
    name: 'Legion 5i (Gen 9)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 139990,
    rating: 4.6,
    popularity: 88,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-5-series/legion-5i-gen-9-(16-inch-intel)/len101g0035',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-5-series/legion-5i-gen-9-(16-inch-intel)/len101g0035' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=legion+5i+gen+9' }
    ],
    specifications: {
      'Display': '16" WQXGA (2560 x 1600), 165Hz, 100% sRGB',
      'Processor': 'Intel Core i7-14650HX',
      'Graphics': 'NVIDIA RTX 4060 (140W)',
      'RAM': '16GB DDR5-5600',
      'Storage': '1TB SSD M.2 2280 PCIe Gen4',
      'Battery': '80Wh',
      'Weight': '2.30 kg',
      'Keyboard': '4-Zone RGB Backlit'
    }
  },
  {
    id: 'redmi-note-13-pro-plus',
    name: 'Redmi Note 13 Pro+',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 31999,
    rating: 4.5,
    popularity: 95,
    productUrl: 'https://www.mi.com/in/product/redmi-note-13-pro-plus-5g/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.mi.com/in/product/redmi-note-13-pro-plus-5g/' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=redmi%20note%2013%20pro%20plus' }
    ],
    specifications: {
      'Display': '6.67" 3D Curved AMOLED, 1.5K, 120Hz',
      'Chipset': 'Dimensity 7200 Ultra (4 nm)',
      'Main Camera': '200 MP (Samsung HP3, OIS) + 8 MP + 2 MP',
      'Selfie Camera': '16 MP',
      'Charging': '120W HyperCharge (100% in 19 min)',
      'Water Resistance': 'IP68',
      'Build': 'Glass back / Vegan Leather',
      'Weight': '204 g'
    }
  },
  {
    id: 'vivobook-16-2024',
    name: 'ASUS Vivobook 16 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 54990,
    rating: 4.3,
    popularity: 90,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-16-x1605/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=asus+vivobook+16+2024' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=asus%20vivobook%2016%202024' }
    ],
    specifications: {
      'Display': '16" WUXGA (1920 x 1200) 16:10',
      'Processor': 'Intel Core i5-1335U',
      'RAM': '16GB DDR4',
      'Storage': '512GB SSD',
      'Battery': '42Whrs',
      'Weight': '1.88 kg',
      'Durability': 'MIL-STD-810H standard'
    }
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a',
    category: 'Smartphone',
    brand: 'Google',
    price: 52999,
    rating: 4.5,
    popularity: 88,
    productUrl: 'https://store.google.com/in/product/pixel_8a',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208a' }
    ],
    specifications: {
      'Display': '6.1" Actua Display, 120Hz, 2000 nits',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'RAM': '8GB LPDDR5X',
      'Camera': '64 MP (Wide) + 13 MP (Ultrawide)',
      'AI Features': 'Magic Editor, Best Take, Circle to Search',
      'Weight': '188 g',
      'Water Resistance': 'IP67'
    }
  },
  {
    id: 'acer-predator-helios-neo-16',
    name: 'Predator Helios Neo 16',
    category: 'Laptop',
    brand: 'Acer',
    price: 119990,
    rating: 4.5,
    popularity: 82,
    productUrl: 'https://www.acer.com/in-en/predator/laptops/helios/helios-neo-16',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=predator+helios+neo+16' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=predator%20helios%20neo%2016' }
    ],
    specifications: {
      'Display': '16" WQXGA (2560 x 1600), 165Hz, 500 nits',
      'Processor': 'Intel Core i7-13700HX',
      'Graphics': 'NVIDIA RTX 4060 (140W)',
      'RAM': '16GB DDR5',
      'Storage': '1TB SSD PCIe Gen4',
      'Thermal': '5th Gen AeroBlade 3D Fan Technology',
      'Weight': '2.60 kg'
    }
  },
  {
    id: 'galaxy-a55',
    name: 'Galaxy A55 5G',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 39999,
    rating: 4.4,
    popularity: 86,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a55-5g-awesome-iceblue-128gb-sm-a556ezbdins/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-a55-5g/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+a55' }
    ],
    specifications: {
      'Display': '6.6" Super AMOLED, 120Hz, 1000 nits',
      'Chipset': 'Exynos 1480 (4 nm)',
      'RAM': '8GB / 12GB',
      'Main Camera': '50 MP + 12 MP + 5 MP',
      'Build': 'Glass Front/Back, Aluminum frame',
      'Water Resistance': 'IP67',
      'Weight': '213 g'
    }
  },
  {
    id: 'hp-spectre-x360-14-2024',
    name: 'HP Spectre x360 14 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    rating: 4.7,
    popularity: 81,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/spectre.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/spectre.html' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+spectre+x360+14+2024' }
    ],
    specifications: {
      'Display': '14" 2.8K (2880 x 1800) OLED Touch, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '32GB LPDDR5x',
      'Storage': '1TB / 2TB SSD',
      'Form Factor': '2-in-1 Convertible',
      'Camera': '9MP with AI Noise Removal',
      'Weight': '1.45 kg'
    }
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.5,
    popularity: 89,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=nothing+phone+2' }
    ],
    specifications: {
      'Display': '6.7" LTPO OLED, 1-120Hz, 1600 nits',
      'Chipset': 'Snapdragon 8+ Gen 1 (4 nm)',
      'Glyph Interface': '33 addressable zones',
      'Camera': '50 MP (IMX890) + 50 MP (JN1)',
      'RAM': '8GB / 12GB LPDDR5',
      'Weight': '201 g',
      'Build': 'Aluminum frame, Glass back'
    }
  },
  {
    id: 'thinkpad-x1-carbon-gen12',
    name: 'ThinkPad X1 Carbon Gen 12',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 215990,
    rating: 4.8,
    popularity: 79,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083' }
    ],
    specifications: {
      'Display': '14" 2.8K (2880 x 1800) OLED, 120Hz, 400 nits',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '32GB LPDDR5X-6400',
      'Security': 'ThinkShield, Fingerprint, IR Camera',
      'Weight': '1.09 kg',
      'Keyboard': 'Tactile backlit, Spill-resistant',
      'Build': 'Carbon Fiber'
    }
  },
  {
    id: 's23-fe',
    name: 'Galaxy S23 FE',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 39999,
    rating: 4.3,
    popularity: 91,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s23-fe/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+s23+fe' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=galaxy%20s23%20fe' }
    ],
    specifications: {
      'Display': '6.4" Dynamic AMOLED 2X, 120Hz',
      'Chipset': 'Exynos 2200 (4 nm)',
      'RAM': '8GB',
      'Camera': '50 MP + 8 MP (Telephoto) + 12 MP (Ultrawide)',
      'Battery': '4500 mAh',
      'Charging': '25W Wired',
      'Water Resistance': 'IP68'
    }
  },
  {
    id: 'msi-katana-15-2024',
    name: 'MSI Katana 15 (2024)',
    category: 'Laptop',
    brand: 'MSI',
    price: 94990,
    rating: 4.2,
    popularity: 78,
    productUrl: 'https://in.msi.com/Laptop/Katana-15-B13VX',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=msi+katana+15+2024' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=msi%20katana%2015%202024' }
    ],
    specifications: {
      'Display': '15.6" FHD, 144Hz, IPS-Level',
      'Processor': 'Intel Core i7-13620H',
      'Graphics': 'NVIDIA RTX 4050 (105W)',
      'RAM': '16GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Weight': '2.25 kg',
      'Keyboard': '4-Zone RGB Gaming Keyboard'
    }
  },
  {
    id: 'vivo-v30-pro',
    name: 'Vivo V30 Pro',
    category: 'Smartphone',
    brand: 'Vivo',
    price: 41999,
    rating: 4.5,
    popularity: 84,
    productUrl: 'https://www.vivo.com/in/products/v30pro',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=vivo%20v30%20pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=vivo+v30+pro' }
    ],
    specifications: {
      'Display': '6.78" 3D Curved AMOLED, 1.5K, 120Hz, 2800 nits',
      'Chipset': 'Dimensity 8200 (4 nm)',
      'Main Camera': '50 MP + 50 MP + 50 MP (ZEISS Optics)',
      'Selfie Camera': '50 MP, Eye AF',
      'Aura Light': 'Studio-quality smart lighting',
      'Battery': '5000 mAh',
      'Weight': '188 g',
      'Thickness': '7.45 mm'
    }
  },
  {
    id: 'alienware-m18-r2',
    name: 'Alienware m18 R2',
    category: 'Laptop',
    brand: 'Dell',
    price: 429990,
    rating: 4.9,
    popularity: 65,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/alienware-m18-r2-gaming-laptop/spd/alienware-m18-r2-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/alienware-m18-r2-gaming-laptop/spd/alienware-m18-r2-laptop' }
    ],
    specifications: {
      'Display': '18" QHD+ (2560 x 1600), 165Hz, G-SYNC',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4090 (175W)',
      'RAM': '64GB DDR5-5200',
      'Storage': '2TB + 2TB RAID 0 SSD',
      'Thermal': 'Element 31 Thermal Interface Material',
      'Weight': '4.23 kg'
    }
  },
  {
    id: 'oneplus-nord-4',
    name: 'OnePlus Nord 4',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 29999,
    rating: 4.6,
    popularity: 96,
    productUrl: 'https://www.oneplus.in/nord-4',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.oneplus.in/nord-4/buy' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+nord+4' }
    ],
    specifications: {
      'Display': '6.74" AMOLED, 1.5K, 120Hz, 2150 nits',
      'Chipset': 'Snapdragon 7+ Gen 3 (4 nm)',
      'RAM': '8GB / 12GB LPDDR5X',
      'Build': 'Metal Unibody',
      'Charging': '100W SuperVOOC (100% in 28 min)',
      'Weight': '199 g',
      'Alert Slider': 'Yes'
    }
  },
  {
    id: 'mac-studio-m2-ultra',
    name: 'Mac Studio (M2 Ultra)',
    category: 'Laptop', // Categorized here for comparison consistency
    brand: 'Apple',
    price: 419900,
    rating: 4.9,
    popularity: 70,
    productUrl: 'https://www.apple.com/in/mac-studio/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/mac-studio' }
    ],
    specifications: {
      'Processor': 'Apple M2 Ultra (24-core CPU)',
      'Graphics': '60-core or 76-core GPU',
      'Neural Engine': '32-core',
      'Memory': '64GB - 192GB Unified Memory',
      'Storage': '1TB - 8TB SSD',
      'Ports': '6x Thunderbolt 4, 2x USB-A, HDMI, 10Gb Ethernet',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '3.6 kg',
      'Build': 'Aluminum Chassis'
    }
  },
  {
    id: 'samsung-tab-s9-ultra',
    name: 'Galaxy Tab S9 Ultra',
    category: 'Smartphone', // Categorized as portable tech entry
    brand: 'Samsung',
    price: 108999,
    rating: 4.7,
    popularity: 76,
    productUrl: 'https://www.samsung.com/in/tablets/galaxy-tab-s9/buy/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/tablets/galaxy-tab-s9-ultra/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+tab+s9+ultra' }
    ],
    specifications: {
      'Display': '14.6" Dynamic AMOLED 2X, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2 for Galaxy',
      'RAM': '12GB / 16GB',
      'S Pen': 'Included, IP68 rated, 2.8ms latency',
      'Water Resistance': 'IP68 (Tablet and S Pen)',
      'Weight': '732 g',
      'Build': 'Armor Aluminum'
    }
  },
  {
    id: 'razr-50-ultra',
    name: 'Motorola Razr 50 Ultra',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 94999,
    rating: 4.6,
    popularity: 75,
    productUrl: 'https://www.motorola.in/smartphones-motorola-razr-50-ultra/p',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+razr+50+ultra' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=motorola%20razr%2050%20ultra' }
    ],
    specifications: {
      'External Display': '4.0" pOLED, 165Hz, HDR10+',
      'Main Display': '6.9" pOLED, 165Hz LTPO',
      'Chipset': 'Snapdragon 8s Gen 3',
      'AI Features': 'Moto AI Photo Enhancement, Smart Connect',
      'Build': 'Vegan Leather, Aluminum frame',
      'Weight': '189 g',
      'Water Resistance': 'IPX8'
    }
  },
  {
    id: 'lg-gram-17-2024',
    name: 'LG Gram 17 (2024)',
    category: 'Laptop',
    brand: 'LG',
    price: 139990,
    rating: 4.4,
    popularity: 72,
    productUrl: 'https://www.lg.com/in/laptops/gram-17-2024-17z90s/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=lg+gram+17+2024' }
    ],
    specifications: {
      'Display': '17" WQXGA (2560 x 1600) IPS, 99% DCI-P3',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '16GB / 32GB LPDDR5X',
      'Storage': '512GB / 1TB SSD',
      'Battery': '77Wh',
      'Weight': '1.35 kg (Unbelievably light for 17")',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'OS': 'Windows 11'
    }
  },
  {
    id: 'google-pixel-9-pro',
    name: 'Google Pixel 9 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 109999,
    rating: 4.8,
    popularity: 97,
    productUrl: 'https://store.google.com/in/product/pixel_9_pro',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%209%20pro' }
    ],
    specifications: {
      'Display': '6.3" LTPO OLED, 1-120Hz, 3000 nits',
      'Chipset': 'Google Tensor G4 (4 nm)',
      'RAM': '16GB LPDDR5X',
      'AI NPU': 'Gemini Nano with Multimodality',
      'Main Camera': '50 MP + 48 MP + 48 MP',
      'Selfie Camera': '42 MP, Dual PD',
      'Charging': '27W Wired, 21W Wireless',
      'Weight': '199 g'
    }
  },
  {
    id: 'razer-blade-14-2024',
    name: 'Razer Blade 14 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 249990,
    rating: 4.8,
    popularity: 68,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-14',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+14+2024' }
    ],
    specifications: {
      'Display': '14" QHD+ 240Hz, 100% DCI-P3',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4070 (140W)',
      'RAM': '32GB DDR5-5600',
      'Storage': '1TB NVMe PCIe 4.0 SSD',
      'Build': 'CNC Aluminum Unibody',
      'Weight': '1.84 kg',
      'Battery': '68.1Wh'
    }
  },
  {
    id: 'moto-g85',
    name: 'Motorola G85 5G',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 17999,
    rating: 4.2,
    popularity: 93,
    productUrl: 'https://www.motorola.in/smartphones-motorola-g85-5g/p',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=motorola%20g85' }
    ],
    specifications: {
      'Display': '6.67" 3D Curved pOLED, 120Hz',
      'Chipset': 'Snapdragon 6s Gen 3',
      'RAM': '8GB / 12GB',
      'Camera': '50 MP (LYT-600, OIS) + 8 MP',
      'Battery': '5000 mAh',
      'Charging': '33W Wired',
      'Weight': '172 g'
    }
  },
  {
    id: 'surface-laptop-7-elite',
    name: 'Surface Laptop 7 (Elite)',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 136990,
    rating: 4.6,
    popularity: 82,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    purchaseLinks: [
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=surface%20laptop%207' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite (12-core)',
      'NPU': '45 TOPS',
      'Display': '13.8" PixelSense Flow, 120Hz',
      'Battery Life': 'Up to 20 hours',
      'Wireless': 'Wi-Fi 7',
      'OS': 'Windows 11 with Copilot+',
      'Weight': '1.34 kg'
    }
  },
  {
    id: 'samsung-a35',
    name: 'Galaxy A35 5G',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 30999,
    rating: 4.2,
    popularity: 87,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-navy-128gb-sm-a356ezbdins/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-a35-5g/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+a35' }
    ],
    specifications: {
      'Display': '6.6" Super AMOLED, 120Hz',
      'Chipset': 'Exynos 1380 (5 nm)',
      'RAM': '8GB',
      'Main Camera': '50 MP + 8 MP + 5 MP',
      'Water Resistance': 'IP67',
      'Build': 'Glass front/back, plastic frame',
      'Weight': '209 g'
    }
  },
  {
    id: 'lenovo-yoga-slim-7x',
    name: 'Lenovo Yoga Slim 7x',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 110990,
    rating: 4.5,
    popularity: 76,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite X1E-78-100',
      'Display': '14.5" 3K (2944 x 1840) OLED Touch, 90Hz',
      'Memory': '16GB / 32GB LPDDR5X-8448',
      'Weight': '1.28 kg',
      'Battery': '70Wh',
      'Ports': '3x USB4 (40Gbps)'
    }
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 69900,
    rating: 4.7,
    popularity: 98,
    productUrl: 'https://www.apple.com/in/iphone-15/',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=iphone%2015' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15' }
    ],
    specifications: {
      'Display': '6.1" Super Retina XDR OLED',
      'Chipset': 'Apple A16 Bionic (4 nm)',
      'Main Camera': '48 MP (Wide) + 12 MP (Ultrawide)',
      'Charging': 'USB-C',
      'Dynamic Island': 'Yes',
      'Weight': '171 g',
      'Water Resistance': 'IP68'
    }
  },
  {
    id: 'pavilion-plus-14-evo',
    name: 'HP Pavilion Plus 14 (EVO)',
    category: 'Laptop',
    brand: 'HP',
    price: 89999,
    rating: 4.4,
    popularity: 83,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+pavilion+plus+14+evo' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED, 120Hz',
      'Processor': 'Intel Core i7-13700H',
      'RAM': '16GB LPDDR5X',
      'Storage': '1TB SSD PCIe Gen4',
      'Weight': '1.40 kg',
      'Camera': '5MP with IR'
    }
  },
  {
    id: 'galaxy-m55',
    name: 'Galaxy M55 5G',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 26999,
    rating: 4.1,
    popularity: 88,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55-5g-light-green-128gb-sm-m556blbdins/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+m55' }
    ],
    specifications: {
      'Display': '6.7" Super AMOLED+, 120Hz, 1000 nits',
      'Chipset': 'Snapdragon 7 Gen 1 (4 nm)',
      'RAM': '8GB / 12GB',
      'Selfie Camera': '50 MP',
      'Charging': '45W Wired Super Fast Charging',
      'Weight': '180 g',
      'NFC': 'Yes'
    }
  },
  {
    id: 'macbook-air-15-m3',
    name: 'MacBook Air 15 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 134900,
    rating: 4.8,
    popularity: 91,
    productUrl: 'https://www.apple.com/in/macbook-air-13-and-15-m3/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-air/15-inch-m3' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+air+15+m3' }
    ],
    specifications: {
      'Display': '15.3" Liquid Retina Display, 500 nits',
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': '8GB - 24GB Unified',
      'Storage': '256GB - 2TB SSD',
      'Audio': 'Six-speaker sound system',
      'Weight': '1.51 kg',
      'Ports': '2x Thunderbolt, MagSafe 3'
    }
  },
  {
    id: 'poco-f6-pro',
    name: 'POCO F6 Pro',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 34999,
    rating: 4.6,
    popularity: 92,
    productUrl: 'https://www.po.co/global/product/poco-f6-pro/',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=poco%20f6%20pro' }
    ],
    specifications: {
      'Display': '6.67" WQHD+ AMOLED, 120Hz, 4000 nits peak',
      'Chipset': 'Snapdragon 8 Gen 2 (4 nm)',
      'RAM': '12GB / 16GB LPDDR5X',
      'Charging': '120W HyperCharge (100% in 19 min)',
      'Main Camera': '50 MP (Light Fusion 800) + 8 MP + 2 MP',
      'Weight': '209 g',
      'Build': 'Metal frame, Glass back'
    }
  },
  {
    id: 'asus-vivobook-s15-oled',
    name: 'Vivobook S 15 OLED (M5506)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    rating: 4.5,
    popularity: 79,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-oled-m5506/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-oled-m5506/' }
    ],
    specifications: {
      'Display': '15.6" 3K (2880 x 1620) OLED, 120Hz',
      'Processor': 'AMD Ryzen 7 8845HS',
      'RAM': '16GB LPDDR5X',
      'Storage': '1TB SSD PCIe 4.0',
      'Weight': '1.50 kg',
      'Battery': '75Whrs',
      'Features': 'ASUS ErgoSense RGB backlit keyboard'
    }
  },
  {
    id: 'oneplus-nord-ce4',
    name: 'OnePlus Nord CE4',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 24999,
    rating: 4.4,
    popularity: 95,
    productUrl: 'https://www.oneplus.in/nord-ce4',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.oneplus.in/nord-ce4/buy' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+nord+ce4' }
    ],
    specifications: {
      'Display': '6.7" Fluid AMOLED, 120Hz',
      'Chipset': 'Snapdragon 7 Gen 3 (4 nm)',
      'RAM': '8GB LPDDR4X',
      'Charging': '100W SuperVOOC',
      'Main Camera': '50 MP (LYT-600) + 8 MP',
      'Battery': '5500 mAh',
      'Weight': '186 g'
    }
  },
  {
    id: 'victus-16-r1000',
    name: 'HP Victus 16 (Intel Core 14th Gen)',
    category: 'Laptop',
    brand: 'HP',
    price: 114990,
    rating: 4.5,
    popularity: 84,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/victus.html',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+victus+16+i7+14th+gen' }
    ],
    specifications: {
      'Display': '16.1" QHD (2560 x 1440), 240Hz, 3ms',
      'Processor': 'Intel Core i7-14700HX',
      'Graphics': 'NVIDIA RTX 4060 (120W)',
      'RAM': '16GB / 32GB DDR5',
      'Storage': '1TB NVMe Gen4 SSD',
      'Battery': '83Wh',
      'Weight': '2.33 kg'
    }
  }
];
