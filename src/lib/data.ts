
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
      'Water Resistance': 'IP68 (up to 1.5m for 30 min)',
      'NFC': 'Yes',
      'SIM Slot': 'Dual SIM (Nano-SIM and eSIM)',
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
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits',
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
      'Main Camera': '48 MP (f/1.8, Wide) + 12 MP (5x Telephoto) + 12 MP (Ultrawide) + TOF 3D LiDAR',
      'Selfie Camera': '12 MP, f/1.9',
      'Video Recording': '4K@24/25/30/60fps, 10-bit HDR, ProRes',
      'Battery': '4441 mAh',
      'Charging Speed': '25W Wired, 15W MagSafe, 7.5W Qi',
      'Build': 'Titanium Frame (Grade 5), Glass Front/Back',
      'Weight': '221 g',
      'Dimensions': '159.9 x 76.7 x 8.3 mm',
      'Water Resistance': 'IP68 (up to 6m for 30 min)',
      'NFC': 'Yes',
      'SIM Slot': 'Dual eSIM or Nano-SIM + eSIM',
      'Ports': 'USB Type-C 3.0, DisplayPort'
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
      'Storage': '128GB / 256GB / 512GB / 1TB',
      'Main Camera': '50 MP (Wide) + 48 MP (Telephoto) + 48 MP (Ultrawide)',
      'Battery': '5050 mAh',
      'Charging Speed': '30W Wired, 23W Wireless',
      'Build': 'Aluminum Frame, Glass Front/Back',
      'Weight': '213 g'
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
      'Resolution': '3024 x 1964 pixels',
      'PPI': '254 ppi',
      'Processor': 'Apple M3 Max (14-core CPU)',
      'Graphics': '30-core GPU',
      'Memory': '36GB Unified Memory (Configurable to 128GB)',
      'Storage': '1TB SSD (Configurable up to 8TB)',
      'Battery': '72.4-watt-hour LiPo',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '1.62 kg',
      'OS': 'macOS Sonoma'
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
      'RAM': '12GB / 16GB',
      'Main Camera': '50 MP (Wide) + 64 MP (Periscope Telephoto) + 48 MP (Ultrawide)',
      'Battery': '5400 mAh',
      'Charging Speed': '100W Wired (100% in 26 min), 50W Wireless',
      'Weight': '220 g'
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
      'Display': '14" 3K (2880 x 1800) OLED, 120Hz',
      'Processor': 'AMD Ryzen 9 8945HS (8-core/16-thread)',
      'Graphics': 'NVIDIA GeForce RTX 4070 (90W TGP)',
      'RAM': '32GB LPDDR5X-6400',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Weight': '1.50 kg',
      'OS': 'Windows 11 Home'
    }
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    rating: 4.8,
    popularity: 84,
    productUrl: 'https://www.mi.com/in/product/xiaomi-14-ultra/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.mi.com/in/product/xiaomi-14-ultra/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=xiaomi+14+ultra' }
    ],
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, Dolby Vision, 3000 nits',
      'Display Size': '6.73 inches',
      'Resolution': '1440 x 3200 pixels',
      'PPI': '522 ppi',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'Main Camera': '50 MP (1-inch sensor, Wide) + 50 MP (Telephoto) + 50 MP (Periscope) + 50 MP (Ultrawide)',
      'Battery': '5000 mAh',
      'Charging Speed': '90W Wired, 80W Wireless',
      'Weight': '220 g'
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
      'Main Display': '7.6" Foldable Dynamic AMOLED 2X, 120Hz',
      'Cover Display': '6.3" Dynamic AMOLED 2X, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM': '12GB',
      'Main Camera': '50 MP + 10 MP + 12 MP',
      'Storage': '256GB / 512GB / 1TB',
      'Weight': '239 g'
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
      'Display': '13.6" Liquid Retina Display',
      'Processor': 'Apple M3 (8-core CPU, 8-core/10-core GPU)',
      'Memory': '8GB / 16GB / 24GB Unified',
      'Battery': 'Up to 18 hours Apple TV app movie playback',
      'Weight': '1.24 kg',
      'OS': 'macOS'
    }
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.4,
    popularity: 89,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=nothing+phone+2' }
    ],
    specifications: {
      'Display': '6.7" LTPO OLED, 1-120Hz',
      'Chipset': 'Snapdragon 8+ Gen 1 (4 nm)',
      'Glyph Interface': 'Customizable LED notification system',
      'Main Camera': '50 MP (IMX890) + 50 MP (Ultrawide)',
      'Battery': '4700 mAh',
      'Charging Speed': '45W Wired, 15W Wireless',
      'Weight': '201 g'
    }
  },
  {
    id: 'blade-16-2024',
    name: 'Razer Blade 16 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 389999,
    rating: 4.9,
    popularity: 70,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-16',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+16+2024' }
    ],
    specifications: {
      'Display': '16" QHD+ 240Hz OLED / Dual Mode Mini-LED',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA GeForce RTX 4090 (175W)',
      'RAM': '32GB / 64GB DDR5-5600',
      'Build': 'CNC Aluminum Unibody',
      'Weight': '2.45 kg'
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
      'Dual Display': '2x 14" 3K (2880 x 1800) OLED, 120Hz',
      'Processor': 'Intel Core Ultra 9 185H',
      'AI NPU': 'Intel AI Boost',
      'RAM': '32GB LPDDR5X',
      'Weight': '1.35 kg (1.65 kg with keyboard)'
    }
  },
  {
    id: 'moto-edge-50-pro',
    name: 'Motorola Edge 50 Pro',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 31999,
    rating: 4.5,
    popularity: 91,
    productUrl: 'https://www.motorola.in/smartphones-motorola-edge-50-pro/p',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=motorola%20edge%2050%20pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+edge+50+pro' }
    ],
    specifications: {
      'Display': '6.7" 1.5K pOLED, 144Hz, Pantone Validated',
      'Chipset': 'Snapdragon 7 Gen 3',
      'Main Camera': '50 MP + 10 MP (Telephoto) + 13 MP (Ultrawide)',
      'Charging Speed': '125W TurboPower Wired, 50W Wireless',
      'Water Resistance': 'IP68',
      'Weight': '186 g'
    }
  },
  {
    id: 'vivobook-s15-ai',
    name: 'ASUS Vivobook S 15 AI',
    category: 'Laptop',
    brand: 'ASUS',
    price: 124990,
    rating: 4.5,
    popularity: 74,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite (12-core)',
      'NPU': 'Qualcomm Hexagon (45 TOPS)',
      'Display': '15.6" 3K OLED, 120Hz',
      'Battery': 'Up to 18 hours',
      'Weight': '1.42 kg',
      'Thickness': '14.7 mm'
    }
  },
  {
    id: 'legion-7i-gen9',
    name: 'Legion 7i (Gen 9)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 179990,
    rating: 4.7,
    popularity: 85,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-7i-gen-9-(16-inch-intel)/len101g0037',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-7i-gen-9-(16-inch-intel)/len101g0037' }
    ],
    specifications: {
      'Display': '16" 3.2K (3200 x 2000) IPS, 165Hz',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4070 (115W)',
      'RAM': '32GB DDR5-5600',
      'Thermal System': 'Legion Coldfront: Hyper',
      'Weight': '2.24 kg'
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
      'Display': '14" 2.8K (2880 x 1800) OLED, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'RAM': '32GB LPDDR5X',
      'Security': 'ThinkShield, Fingerprint, IR Camera',
      'Weight': '1.09 kg',
      'Keyboard': 'Tactile backlit, Spill-resistant'
    }
  },
  {
    id: 'alienware-m16-r2',
    name: 'Alienware m16 R2',
    category: 'Laptop',
    brand: 'Dell',
    price: 189990,
    rating: 4.6,
    popularity: 77,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/alienware-m16-r2-gaming-laptop/spd/alienware-m16-r2-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/alienware-m16-r2-gaming-laptop/spd/alienware-m16-r2-laptop' }
    ],
    specifications: {
      'Display': '16" QHD+ (2560 x 1600) 240Hz',
      'Processor': 'Intel Core Ultra 9 185H',
      'Graphics': 'RTX 4070',
      'Features': 'Stealth Mode, Cryo-tech Thermal',
      'Weight': '2.61 kg'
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
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+razr+50+ultra' }
    ],
    specifications: {
      'External Display': '4.0" pOLED, 165Hz',
      'Main Display': '6.9" pOLED, 165Hz Foldable',
      'Chipset': 'Snapdragon 8s Gen 3',
      'AI Features': 'Moto AI Photo Enhancement',
      'Weight': '189 g'
    }
  },
  {
    id: 'pavilion-plus-14',
    name: 'HP Pavilion Plus 14',
    category: 'Laptop',
    brand: 'HP',
    price: 79999,
    rating: 4.3,
    popularity: 81,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED',
      'Processor': 'Intel Core i7-1355U',
      'RAM': '16GB DDR5',
      'Weight': '1.40 kg'
    }
  },
  {
    id: 'surface-laptop-7',
    name: 'Surface Laptop 7',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 116990,
    rating: 4.5,
    popularity: 78,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    purchaseLinks: [
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=surface%20laptop%207' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '13.8" PixelSense Flow',
      'OS': 'Windows 11 with Copilot+',
      'Build': 'Anodized Aluminum',
      'Weight': '1.34 kg'
    }
  },
  {
    id: 'yoga-slim-7x',
    name: 'Lenovo Yoga Slim 7x',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 110990,
    rating: 4.4,
    popularity: 76,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '14.5" 3K OLED Touch',
      'Weight': '1.28 kg',
      'Battery': '70Wh'
    }
  },
  {
    id: 'zenbook-14-oled-ux3405',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/' }
    ],
    specifications: {
      'Display': '14" 3K OLED, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'Weight': '1.20 kg',
      'Durability': 'US MIL-STD 810H'
    }
  },
  {
    id: 'spectre-x360-14-2024',
    name: 'HP Spectre x360 14',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    rating: 4.6,
    popularity: 81,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/spectre.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/spectre.html' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED Touch',
      'Processor': 'Intel Core Ultra 7 155H',
      'Form Factor': '2-in-1 Convertible',
      'Weight': '1.45 kg'
    }
  },
  {
    id: 'iphone-15-plus',
    name: 'iPhone 15 Plus',
    category: 'Smartphone',
    brand: 'Apple',
    price: 79900,
    rating: 4.6,
    popularity: 90,
    productUrl: 'https://www.apple.com/in/iphone-15/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15+plus' }
    ],
    specifications: {
      'Display': '6.7" Super Retina XDR',
      'Chipset': 'Apple A16 Bionic',
      'Connector': 'USB-C',
      'Weight': '201 g'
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
      'Display': '6.1" Actua Display, 120Hz',
      'Chipset': 'Google Tensor G3',
      'AI Features': 'Circle to Search, Magic Editor',
      'Weight': '188 g'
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
      { provider: 'Official', url: 'https://www.oneplus.in/open/buy' }
    ],
    specifications: {
      'Main Display': '7.82" Fluid AMOLED, 120Hz',
      'Cover Display': '6.31" Fluid AMOLED, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2',
      'Camera': '48 MP + 64 MP + 48 MP Hasselblad',
      'Weight': '239 g'
    }
  },
  {
    id: 'vivobook-pro-15-oled',
    name: 'ASUS Vivobook Pro 15 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 104990,
    rating: 4.4,
    popularity: 79,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-pro-15-oled-n6506/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-pro-15-oled-n6506/' }
    ],
    specifications: {
      'Display': '15.6" 3K OLED, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'RTX 4050 / 4060',
      'Weight': '1.80 kg'
    }
  },
  {
    id: 'ipad-pro-m4',
    name: 'iPad Pro 13 (M4)',
    category: 'Smartphone', // Represented as tablet/smartphone entry
    brand: 'Apple',
    price: 129900,
    rating: 4.9,
    popularity: 91,
    productUrl: 'https://www.apple.com/in/ipad-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-ipad/ipad-pro' }
    ],
    specifications: {
      'Display': '13" Tandem OLED, 120Hz',
      'Processor': 'Apple M4',
      'Thickness': '5.1 mm',
      'Pencil Support': 'Apple Pencil Pro',
      'Weight': '579 g'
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
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202a%20plus' }
    ],
    specifications: {
      'Display': '6.7" AMOLED, 120Hz',
      'Chipset': 'Dimensity 7350 Pro 5G',
      'Main Camera': '50 MP + 50 MP',
      'Selfie Camera': '50 MP',
      'Weight': '190 g'
    }
  },
  {
    id: 'samsung-tab-s9-ultra',
    name: 'Galaxy Tab S9 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 108999,
    rating: 4.7,
    popularity: 76,
    productUrl: 'https://www.samsung.com/in/tablets/galaxy-tab-s9/buy/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/tablets/galaxy-tab-s9/buy/' }
    ],
    specifications: {
      'Display': '14.6" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 2 for Galaxy',
      'S Pen': 'Included, IP68 rated',
      'Weight': '732 g'
    }
  }
];
